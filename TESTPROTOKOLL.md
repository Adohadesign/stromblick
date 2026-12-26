# TESTPROTOKOLL — StromBlick v1.4.0
26.12.2026
## Tatsächlich ausgeführt
- Ausgangsstand v1.3.0: Node-Testlauf 10/10 Gruppen bestanden.
- v1.4.0: Node-Testlauf 16/16 Gruppen bestanden (einschließlich 16 historischer Rechenprüfungen).
- Neue Rechentests: automatische Ergänzung, unveränderte Messungen/Einstellungen/Zahlungen, keine doppelte Migration, unveränderte Dezemberkosten, stichtagsgenaue Kostenteilung und Prognose, Schutz manueller Tarife, spätere Tarife, Vergleich bei 5.000 kWh.
- JavaScript-Syntaxprüfung der geänderten Kernmodule und des generierten Android-App-Moduls.
- Android-Asset-Vorbereitung: 10 Dateien; Backup-Bridge wurde durch bestehendes Script eingebaut.
## Nicht erfolgreich ausführbar
- Browser-Integrationstest: Playwright-Browser fehlt; System-Chromium verweist auf fehlende Binärdatei. Testcode vorhanden, kein erfolgreicher UI-Test behauptet.
- APK-Kompilierung: lokales Android-SDK und Gradle fehlen.
- Reales Handy, Installations-Update/Signatur, Web-Publishing und Service-Worker-Live-Upgrade nicht verifiziert.

- HTML-ID-Abgleich mit der App, Manifest-JSON und Syntax aller Kernmodule erfolgreich.
