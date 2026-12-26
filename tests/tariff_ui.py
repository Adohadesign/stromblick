"""Mobile browser test with isolated storage. Requires Playwright and Chromium."""
from playwright.sync_api import sync_playwright
from pathlib import Path
from datetime import datetime, timezone
import os, shutil, subprocess, sys, time
root = Path(__file__).resolve().parents[1]
server = subprocess.Popen([sys.executable, "-m", "http.server", "8723", "--bind", "127.0.0.1"], cwd=root, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
try:
    time.sleep(.5)
    with sync_playwright() as p:
        executable = os.getenv("CHROMIUM_PATH") or shutil.which("chromium")
        browser=p.chromium.launch(headless=True, executable_path=executable, args=["--no-sandbox"])
        context=browser.new_context(viewport={"width":390,"height":844},is_mobile=True,has_touch=True,locale="de-DE",timezone_id="Europe/Berlin",accept_downloads=True)
        page=context.new_page()
        page.clock.install(time=datetime(2026,12,26,12,tzinfo=timezone.utc))
        errors=[]
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.goto("http://127.0.0.1:8723/",wait_until="load")
        page.locator("#welcome").wait_for(state="visible")
        page.locator("#setupForm button[type=submit]").click()
        page.locator("#app").wait_for(state="visible")
        page.locator("#moreDetails summary").click()
        assert "30,3569" in page.locator("#currentTariff").inner_text()
        assert "34,97" in page.locator("#nextTariff").inner_text()
        page.locator("#manualButton").click()
        page.locator("#readingInput").fill("11.750")
        page.locator("#readingForm button[type=submit]").click()
        page.locator("#readingDialog").wait_for(state="hidden")
        assert "11.750" in page.locator("#currentReading").inner_text()
        page.locator("#paymentsList [data-payment-id]").first.click()
        page.wait_for_function("document.getElementById('paidStat').textContent.includes('150,00')")
        # Simulate the prior app's real persisted schema, without the 2027 tariff.
        old = page.evaluate("""async()=>{const {loadState,saveState}=await import('./storage.mjs');const s=await loadState();s.tariffs=s.tariffs.filter(t=>t.from!=='2027-01-01');await saveState(s);return s}""")
        page.reload(wait_until="load")
        page.locator("#app").wait_for(state="visible")
        current=page.evaluate("""async()=>{const {loadState}=await import('./storage.mjs');return await loadState()}""")
        for key in ("settings","readings","payments"):
            assert current[key]==old[key],key
        assert len(current["tariffs"])==len(old["tariffs"])+1
        assert current["tariffs"][-1]["priceCt"]==34.97
        page.locator("#settingsButton").click()
        page.locator("input[name=tariffDate]").fill("2027-01-01")
        assert page.locator("#settingsForm input[name=priceCt]").input_value()=="34,97"
        with page.expect_download() as downloaded:
            page.locator("#exportButton").click()
        assert downloaded.value.suggested_filename.endswith(".json")
        page.locator("[data-close=settingsDialog]").click()
        page.clock.set_fixed_time(datetime(2027,1,1,12,tzinfo=timezone.utc))
        page.reload(wait_until="load")
        page.locator("#app").wait_for(state="visible")
        page.locator("#moreDetails summary").click()
        assert "34,97" in page.locator("#currentTariff").inner_text()
        assert "11.750" in page.locator("#currentReading").inner_text()
        assert "150,00" in page.locator("#paidStat").inner_text()
        assert not errors,errors
        print("Mobile Chromium: Einrichtung, Messung, Abschlag, Altbestand-Migration, Wiederladen, Preisdatum, JSON-Export, Jahreswechsel bestanden")
        browser.close()
finally:
    server.terminate()
    server.wait(timeout=3)
