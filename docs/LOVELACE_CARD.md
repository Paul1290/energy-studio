# Energy Studio – Lovelace Custom Card (verbindliche Produktrichtung)

## Ziel
Energy Studio wird **als native Home-Assistant-Lovelace-Custom-Card** eingebaut – kein dauerhaftes Standalone-Webportal und kein zwingendes eigenes Seitenleisten-Panel. Der aktuelle Vite-Server ist **ausschließlich die lokale Entwicklungsumgebung**.

## Installation und Nutzung (geplant)
- HACS-Frontend-Resource, z. B. `energy-studio-card.js`, lädt im Home-Assistant-Dashboard.
- Kartenregistrierung als `custom:energy-studio-card`.
- Ein grafischer Lovelace-Karteneditor dient der Auswahl einer Anlagenkonfiguration und eines Layouts; zusätzliche Editor-Aktionen können direkt innerhalb der Karte geöffnet werden.
- Home Assistant verwaltet Dashboard-Seiten, Kartengröße und gewöhnliche Lovelace-Berechtigungen.
- Eine Karte kann im Sections-Dashboard oder in anderen Lovelace-Layouts platziert werden; responsive Breiten und Höhen sind zu berücksichtigen.
- Mehrere Instanzen derselben Karte (z. B. Gesamtenergie, nur Wärme, nur Elektrik) können dasselbe Anlagenmodell mit unterschiedlichen Ansichten verwenden.

## Architektur
- Eine wiederverwendbare React-UI (Anlageneditor, Visualisierung, Komponenten), unabhängig von der Host-Umgebung.
- Separater Lovelace-Custom-Element-Adapter mit `setConfig`, `hass` und Karteneditor-Registrierung.
- Der Adapter übergibt Home-Assistant-Zustände und Konfigurations-Callbacks an React; keine langfristig hart codierten Entity-IDs.
- Optional separate HA-Custom-Integration für zentrale Anlagenkonfiguration, Validierung und Persistenz über HA Storage API; der Lovelace-Adapter bleibt der primäre Einstiegspunkt.
- Standalone-Vite-Modus bleibt nur für Entwicklung, Demos und automatisierte Tests erhalten.

## Kartenkonfiguration (Zielschema, noch nicht implementiert)
```yaml
type: custom:energy-studio-card
plant_id: main
view: overview
editor_enabled: true
```
Die konkrete Konfiguration kann sich vor der ersten HA-Veröffentlichung ändern.

## Sicherheitsgrenzen
Der Karteneditor stellt keine sicherheitskritischen Regelungen bereit. Bestehende Kessel-, Heizungs- und HA-Automationen bleiben unabhängig. Steuerfunktionen werden nur nach expliziter Prüfung, mit HA-Berechtigungen und sicherem Standard implementiert.

## Nicht in v0.1 implementiert
- HACS-Build und Lovelace-Kartenadapter
- Grafischer HA-Karteneditor
- HA-Entitätserkennung, Live-Visualisierung, serverseitige Speicherung
- Produktionsreife Bedienung oder responsive Karteninstanzen
