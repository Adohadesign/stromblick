# MASTERKONZEPT — StromBlick
Stand: 26.12.2026 · Produktversion v1.4.0
## Zweck und feste Entscheidungen
Ein Nutzer erfasst Stromzählerstände manuell auf einem Android-Handy mit automatischem Datum. Mobile-First-PWA auf GitHub Pages sowie Android-WebView-APK, lokale IndexedDB ohne Server/Cloud, Backup und Import als JSON. Keine automatisierte Foto-/OCR-Eingabe im aktuellen bestätigten Quellcode. Elektrische Heizung und Warmwasser sind Teil des gesamten gemessenen Stromverbrauchs. Kein Geräte-Einzelverbrauch.
## Datenmodell (Schema 1)
- settings: Grundzählerstand, Start- und Enddatum, erwartetes Rechnungsdatum, Vorjahresverbrauch.
- tariffs: Beginn, Brutto-Arbeitspreis in Cent/kWh, Jahresgrundpreis brutto.
- readings: ID, Messdatum, kWh, Zeitstempel.
- payments: ID, Fälligkeitsdatum, Betrag, bestätigt bezahlt.
## Berechnung und Anzeige
Zählerdifferenz, Plausibilitätskontrolle, Kosten nach zeitlich gültigem Tarif, anteiliger Grundpreis, Monatsdiagramm und Jahresprognose. Verteilung zwischen Ablesungen ist eine Schätzung, ebenso Prognosen auf Basis des Tagesdurchschnitts. Bezahlte und offene Abschläge werden separat behandelt.
Seit v1.3.0: 150 € offene Standardabschlagsvorlage; frühere bestätigte Zahlungen und individuelle Einträge bleiben unberührt.
Seit v1.4.0: bestätigter WF-web.Strom-Preis 34,97 ct/kWh ab 01.01.2027; nur bei eindeutig passendem altem Preis ohne bestehenden Stichtag automatisch ergänzen. Unbestätigte Steuerentlastungen nicht einrechnen. Vergleich der Preise 2026/2027 bei identischem Verbrauch; aktuelle/kommende Tarife anzeigen. Individuelle Tarifänderungen weiterhin in Einstellungen.
## Grenzen
Keine Cloud-Synchronisation, keine automatische Zahlungserkennung, kein vollständiges Jahresarchiv. Messlücken und saisonale Verbräuche können Prognoseabweichungen verursachen. Änderungen immer versioniert, mit Backup und Regressionstests.
