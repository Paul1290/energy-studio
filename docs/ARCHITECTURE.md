# Energy Studio – Architektur v0.1

## Ziel
Modulare Energieanlagenvisualisierung für Home Assistant OS. Ein Anlagenmodell besteht aus Komponenten, typisierten Anschlüssen und Verbindungen. Spätere Editorversionen unterstützen freie Anschlusshöhen, Leitungs-Wegpunkte und eigene PC-/Tablet-/Handy-Layouts.

## Frontend
React, TypeScript und XYFlow. Aktueller Stand: lokaler editorfähiger Prototyp mit Demoanlage, Gerätebibliothek, Drag & Drop, einfacher Anschlussprüfung, JSON-Import/-Export und Speicherung im Browser.

## Backend – geplant
Home-Assistant-Custom-Integration in Python, Konfigurationsspeicherung über Home Assistants Speichermechanismus, autorisierte WebSocket-Kommunikation, Sensor- und Aktorzuordnung.

## Sicherheitsgrenzen
Der editorinterne Anschlusscheck prüft nur passende Kategorien. Er ist **keine hydraulische Planung**. Kein sicherheitskritischer Betrieb, keine direkte Kesselsteuerung und keine Änderung bestehender HA-Automationen.

## Geplante Meilensteine
1. Modell, Tests, reproduzierbarer Build.
2. Dynamische Ports, Leitungswege, Undo/Redo, Geräteparameter.
3. Hochwertige 2,5D-Komponenten.
4. Integration in HA OS und echte Sensoren.
5. Analytics, Rollen, Bedienung und Automationen.
