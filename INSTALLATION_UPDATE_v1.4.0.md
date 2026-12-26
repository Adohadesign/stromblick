# Installation – StromBlick v1.4.0 (Tarif 2027)
1. In der bisherigen App Einstellungen → Backup exportieren. JSON-Datei sicher aufbewahren. Nicht deinstallieren.
2. ZIP vollständig entpacken. Aus GITHUB_UPLOAD sowohl Dateien als auch Unterordner an exakt denselben Pfaden im bestehenden Repository Adohadesign/stromblick ersetzen. Den Ordner GITHUB_UPLOAD selbst nicht als Unterordner hochladen. Versteckten Ordner .github beachten. Keine sonstigen Dateien löschen.
3. Web-App: Veröffentlichung auf GitHub Pages abwarten, App online schließen und erneut öffnen; im Fußbereich v1.4.0 kontrollieren.
4. Android-App: Im GitHub-Repository Actions → Android-APK erstellen → neuesten erfolgreichen Lauf → Artifacts → StromBlick-v1.4.0-TARIF2027-APK. APK aus dem Artefakt-ZIP entpacken und über die bestehende Installation installieren. Bei nicht kompatibler Signatur zuerst abbrechen und Datensicherung prüfen, nicht ungeprüft deinstallieren.
5. Unter Weitere Informationen → Stromtarif prüfen: ab 01.01.2027 34,97 ct/kWh, 15 €/Monat. Wenn der Vorgängertarif abweicht oder ein Preis zum 01.01.2027 bereits vorhanden ist, bleibt dieser unberührt; bei Bedarf in Einstellungen korrigieren.
6. Zählerstände und Zahlungen nach dem Update kontrollieren.
## Rollback
Die ZIP enthält die Sicherung der ersetzten Dateien in ROLLBACK_v1.3.0. Alternativ GitHub zur vorherigen Version zurücksetzen. Das Datenbankschema bleibt kompatibel. Ein hinzugefügter Tarif bleibt in der lokalen Datenbank und kann über Einstellungen korrigiert werden. Die neuen Test-/Anleitungsdateien sind für die alte App nicht notwendig. Kein Datenreset.
