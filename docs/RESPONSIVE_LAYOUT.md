# Responsive Darstellung – verbindliche Anforderungen

## Leitprinzip
**Tablet-first:** Die Lovelace-Karte zeigt auf Tablets die **vollständige Anlagenübersicht**. PC und Tablet zeigen grundsätzlich den gleichen Funktions- und Informationsumfang. Auf dem PC werden keine zusätzlichen Elemente erzwungen. Smartphones verwenden eine bewusst vereinfachte, jedoch funktional erreichbare Darstellung.

## Tablet
- Primäre Zielansicht, besonders im Querformat für das Wandtablet.
- Alle für die gewählte Anlagenansicht konfigurierten Komponenten, Wärmeerzeuger, Verbraucher, Speicher und Verbindungen sollen gemeinsam sichtbar sein.
- Darstellung mit skalierbarer SVG/Graph-Fläche, ohne horizontalen Seiten-Scrollzwang; wo nötig Zoom/Pan und Vollbildansicht anbieten.
- Status, Temperaturen und animierte Leitungen bleiben sichtbar, sofern die Informationsdichte dies zulässt.
- Editor ist touchfähig: Auswahl, Verschieben, Zoom, Verbindungserstellung, Eigenschaften bearbeiten.

## PC
- Im Grundsatz identische vollständige Darstellung wie auf dem Tablet.
- Mehr Platz wird zur besseren Lesbarkeit/Skalierung genutzt, **nicht** zur obligatorischen Anzeige zusätzlicher Funktionen, Seitenleisten oder Diagramme.
- Optionaler Vollbildeditor möglich, aber nicht verpflichtender Standard.

## Smartphone
- Automatische Kompaktansicht mit priorisierten Leistungs-/Temperaturwerten.
- Vereinfachte Verbindungsdarstellung, Gruppierung und einklappbare Sektionen.
- Details eines Objekts durch Antippen erreichbar, keine wesentlichen Anlageninformationen gehen funktional verloren.
- Mobiler Editor darf einfacher sein; voller Editor auf Tablet und PC.

## Architekturfolgen
- Dieselbe Anlagenkonfiguration für alle Geräte.
- Präsentationsprofile nur für Position, Größe, Zoom, Gruppierung und Sichtbarkeit; **keine separate Geräte-Datenbasis**.
- Responsive Verhalten richtet sich primär nach der tatsächlichen **Kartenbreite**, nicht allein nach dem Gerätetyp.
- Karten können unterschiedliche Größen in HA-Dashboards einnehmen. Bei unzureichendem Platz muss die UI lesbar reagieren; keine Garantie, dass beliebig komplexe Anlagen stets ohne Scrollen passen.
- Desktop und Tablet teilen standardmäßig dasselbe vollständige Layout; Nutzer können optional eigene Ansichten festlegen.

## Status
Anforderung dokumentiert. Im aktuellen v0.1-Vite-Prototyp noch nicht vollständig implementiert.
