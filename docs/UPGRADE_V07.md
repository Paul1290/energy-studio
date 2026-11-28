# Energy Studio v0.7 – Installation und Test

## Ziel
- **Jede Lovelace-Karte ist eine eigene Anlage**. Keine internen Seiten-Tabs oder Sichtbarkeits-Zuordnungen mehr.
- Editor: Gerät, Anschlüsse und Sensoren; eigener Schalter für Statuspunkt bei Pumpen und Erzeugern. Sensor-Darstellung `hidden` blendet auch einen Sensorpunkt auf dem Plan aus.
- Objektgrafiken skalieren mit der Darstellungsbreite/-höhe; die numerischen Größen können per Eingabe festgelegt werden.
- Im Anzeigemodus öffnet ein Klick auf ein Objekt **rechts eine große Detail-Schublade**, bei einem Sensor die Sensor-Historie ebenfalls rechts.
- Die HA-Integration speichert Anlagen serverseitig unter `/config/.storage/energy_studio.plants` (HA Store); Home-Assistant-Backups sichern die Dateien bei einer regulären vollständigen Konfigurationssicherung.

## 0. Vorher sichern
Vor dem Upgrade im bestehenden Energy Studio **JSON exportieren**. Die alte Karte behält die browserlokale Kopie. Außerdem möglichst ein Home-Assistant-Backup anfertigen.

## 1. Windows: Bauen
```powershell
cd $HOME\Development\energy-studio
git pull
npm install
npm run build
```

## 2. Zwei Teile nach Home Assistant kopieren
1. Die fertige Datei `dist-card/energy-studio-card.js` nach `/config/www/energy-studio/energy-studio-card.js` kopieren (alte Datei ersetzen).
2. Den vollständigen Ordner `custom_components/energy_studio` nach `/config/custom_components/energy_studio` kopieren; mindestens `__init__.py` und `manifest.json` müssen darin liegen.

### Konfigurationsdatei
In `/config/configuration.yaml` **einmalig** ergänzen:

```yaml
energy_studio:
```

Danach die HA-Konfiguration prüfen und **Home Assistant Core neu starten**. Für eine reine JS-Karten-Aktualisierung ist kein HA-Neustart nötig; für die erstmalige Backend-Integration schon.

## 3. Lovelace-Ressource aktualisieren
Home Assistant → Einstellungen → Dashboards → Ressourcen; als JavaScript-Modul:

```
/local/energy-studio/energy-studio-card.js?v=7
```

Browser hart aktualisieren (Strg+F5).

## 4. Karten separat auf echte HA-Seiten
Auf **Start**:

```yaml
type: custom:energy-studio-card
title: Start
project_id: haus-start
```

Auf **Energie**:

```yaml
type: custom:energy-studio-card
title: Elektrik
project_id: haus-elektrik
```

Auf **Heizung**:

```yaml
type: custom:energy-studio-card
title: Heizung
project_id: haus-heizung
```

**Wichtig:** Für unterschiedliche Anlagenansichten verschiedene `project_id` verwenden; eine ID teilen bedeutet bewusst *denselben* Anlagenplan teilen.

## 5. Speicherstatus prüfen
In der Karte:
- **HA gespeichert**: Home-Assistant-Backend erreichbar. Beim Speichern wird in HA gespeichert.
- **Nur lokal**: Das Backend ist noch nicht aktiv; Speicherung bleibt browserlokal.
- **Verbinde …**: Es wird noch auf eine Antwort des Backends gewartet.

Hat die Karte unter `main` einen alten Browser-Entwurf, sollte dieser *vor Änderung der Projekt-ID* per JSON exportiert werden. Nach Umstellung auf `haus-heizung` im neuen Editor JSON importieren, speichern und Erfolgsmeldung prüfen. Nach dem Speichern die Ansicht auf einem zweiten Gerät mit derselben `project_id` öffnen; gegebenenfalls Seite neu laden.

## Noch nicht fertig
- Fertige Installation als HACS-Integration oder automatisches Update.
- Echtes Live-Push zwischen bereits gleichzeitig geöffneten unterschiedlichen Browsern; die Daten liegen zentral, für Änderungen auf anderen Geräten ist aktuell ein Seiten-Reload nötig.
- Automatische 2,5D-Darstellung aller Gerätetypen im selben Qualitätsgrad, benutzerdefinierte Komponentengrafiken.
- Browser-Entwurf nicht automatisch in HA übernehmen: explizit über Editor speichern.
- Es gibt keine Schalt-, Kessel- oder sicherheitskritischen Automationsfunktionen in dieser Karte.
