# Energy Studio – persistenter Home-Assistant-Speicher

Die Integration speichert Anlagen unter `/config/.storage/energy_studio.plants` mit der HA Storage API.

Installation: Ordner `custom_components/energy_studio` nach `/config/custom_components/energy_studio` kopieren. In `/config/configuration.yaml` einmalig `energy_studio:` ergänzen. HA-Konfiguration prüfen und Home Assistant Core neu starten. Anschließend die neue Custom-Card-Datei kopieren und den Ressourcen-Parameter auf `?v=7` erhöhen.

Die Lesefunktion verwendet `energy_studio/get_plant`, die Schreibfunktion `energy_studio/save_plant` (nur HA-Administrator, Versionsprüfung gegen Überschreiben paralleler Änderungen). Die normale Sicherung von `/config` in HA-Backups enthält auch die Datei unter `.storage`.

Bis zur erfolgreichen Installation des Backends verwendet die Karte browserlokale Speicherung mit deutlichem Hinweis. Bestehende Browser-Entwürfe können im Editor geöffnet und mit Speichern nach HA übernommen werden. Keine Hardwaresteuerung.
