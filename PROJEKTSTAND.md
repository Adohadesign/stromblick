# PROJEKTSTAND — StromBlick v1.4.0
Stand: 26.12.2026
Basis: GitHub main, Commit f343339a0237c2a0b73e617d24fcf1b8c56567b4 (v1.3.0).
## Änderungen
- WF-web.Strom: 34,97 ct/kWh brutto ab 01.01.2027, Grundpreis unverändert 180 €/Jahr.
- Bei passendem Vorgängertarif (30,3569 oder 30,36 ct/kWh und 180 €/Jahr) wird der neue Tarif einmalig ergänzt. Bestehende Tarife ab diesem Datum oder individuell abweichende Vorgängertarife werden nicht geändert. Die bisherige v1.3.0-Abschlagsmigration bleibt unverändert.
- Aktueller und nächster Tarif im aufklappbaren Detailbereich, Vergleich der angebotenen Jahrespreise bei identischem Vorjahresverbrauch. Keine unbestätigte staatliche Entlastung eingerechnet.
- Tarifformular übernimmt beim Wechsel des Stichtags den dazu gespeicherten Preis.
- Web-Cache und Android-Version aktualisiert.
## Daten und Rollback
Schema 1, Speichername, gespeicherte Messungen, Zahlungen und frühere Tarife unverändert durch die neue Tarifmigration. Vor dem Update JSON-Backup exportieren. Bei Rückkehr zu v1.3.0 bleibt der neue gespeicherte Tarif kompatibel; wenn gewünscht über Einstellungen korrigieren. Keine Deinstallation ohne geprüfte Sicherung.
## Status
Siehe TESTPROTOKOLL.md. APK-Build und echter Android-Test noch nicht bestätigt.
