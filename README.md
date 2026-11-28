# Energy Studio – Dashboard-Karte für Home Assistant

Grafischer Editor für elektrische Energie- und Heizungsanlagen mit frei platzierbaren, skalierbaren Komponenten, Sensoren und Leitungen. **Entwicklungsstand: Beta – eigene Installationen vorher sichern.**

## Installation der Karte über Home Assistant 2026.11+

1. **Einstellungen → Marketplace → Aus Link hinzufügen**.
2. Repository `https://github.com/Paul1290/energy-studio` eintragen.
3. Inhaltstyp **Dashboard** wählen, falls Home Assistant danach fragt. Dieses Repository enthält derzeit außerdem den Quellcode für ein separates HA-Backend; der Marketplace installiert **aus diesem Link zunächst nur die Dashboard-Karte**.
4. **Installieren** und anschließend den Browser neu laden.
5. Auf dem gewünschten Dashboard eine Karte mit folgendem YAML anlegen:

```yaml
type: custom:energy-studio-card
title: Energie Studio
project_id: main
```

Der Marketplace lädt die JavaScript-Datei automatisch nach `/config/www/community/energy-studio/energy-studio-card.js` und registriert sie normalerweise als Dashboard-Ressource. **Nicht zusätzlich** die bisherige manuell eingetragene Resource `/local/energy-studio/energy-studio-card.js?v=7` aktiv lassen, da die Karte sonst doppelt geladen wird. Lösche die alte Resource erst, nachdem die Marketplace-Datei installiert ist, und entferne bei Bedarf deren manuelle Kopie.

Wenn `www/community/energy-studio/energy-studio-card.js` noch nicht im Repo veröffentlicht wurde, ist der Build über GitHub Actions noch nicht abgeschlossen. Siehe `dist/energy-studio-card.js` und den Build-Status.

## Getrennte HA-Seiten

Lege ganz normale Home-Assistant-Views an und füge pro View eine separate Energy-Studio-Karte mit eigenständiger `project_id` hinzu:

```yaml
type: custom:energy-studio-card
title: Heizung
project_id: haus-heizung
```

Die Kartenverwaltung ist unabhängig, keine künstliche Filterung nach Strom/Heizung.

## Serverseitige Speicherung – separates Backend

Für echte Synchronisation zwischen PC und Tablet ist derzeit **zusätzlich** die Python-Integration nötig. Die Karte selbst funktioniert auch ohne sie, speichert dann aber nur lokal.

Vorhandene Entwürfe im Editor zuerst als JSON exportieren. Dann den Ordner `custom_components/energy_studio` manuell nach `/config/custom_components/energy_studio` kopieren. In `/config/configuration.yaml` einmalig `energy_studio:` ergänzen, Konfiguration prüfen und HA Core neu starten. Mit installiertem Backend speichert die Karte unter `/config/.storage/energy_studio.plants` per HA Storage API.

Eine eigene Marketplace-Verpackung für dieses Python-Backend braucht ein separates Repository. **Dieses Repository ist zuerst für den Dashboard-Typ eingerichtet.**

## Entwicklung

```bash
npm install
npm run build
```

- Quellen: `src/`
- Build der Dashboard-Karte: `dist-card/energy-studio-card.js`
- Veröffentlichte Marketplace-Datei: `dist/energy-studio-card.js` (automatisch durch GitHub Actions erzeugt)
- HA-Backend: `custom_components/energy_studio/`
- Installation: `docs/UPGRADE_V07.md`

Der Editor steuert keine Kessel, Pumpen oder Relais; er zeigt HA-Zustände an. Niemals HA-Tokens, Benutzerkonfigurationen oder private Sensorwerte in diesem Repository veröffentlichen.
