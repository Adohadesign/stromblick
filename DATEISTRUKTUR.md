# DATEISTRUKTUR — StromBlick v1.4.0
Alle Pfade relativ zum Repository-Stamm. Update-Dateien:
- index.html – Oberfläche und Tarifübersicht
- app.mjs – Bedienung und Tarifmigration
- calculations.mjs – Tariflogik, Prognose, Datenvalidierung
- service-worker.js – Web-App-Cache
- android/build.gradle.kts – Android-Version
- scripts/prepare-android.mjs – Android-Asset-Erstellung
- .github/workflows/build-apk.yml – APK-Build und Artefaktname
- tests/manual-input.test.mjs – Versionsprüfung
- tests/tariff-2027.test.mjs – Tarif-Regression
- tests/tariff_ui.py – optionaler mobiler Browser-Test
- README.md, MASTERKONZEPT.md, PROJEKTSTAND.md, DATEISTRUKTUR.md, TESTPROTOKOLL.md, PROJEKTSTAND_ANDROID.md, TESTPROTOKOLL_ANDROID.md – Dokumentation
- INSTALLATION_UPDATE_v1.4.0.md – Installation und Rückkehr
Alle weiteren Dateien bleiben auf dem Stand des Basis-Commits, insbesondere storage.mjs, styles.css, manifest.webmanifest, Icons, bestehende Tests und Android-Quellcode. Ältere Release-Dokumente bleiben als Archiv bestehen.
