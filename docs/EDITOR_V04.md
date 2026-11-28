# Energy Studio – Version 0.4: Anlageneditor direkt in der Karte

## Warum dieser Schritt?

Der bisherige Editor war im engen Home-Assistant-Karteneditor kaum bedienbar. Jetzt öffnet **Bearbeiten** direkt in der Energy-Studio-Karte einen großen, nahezu bildschirmfüllenden Editor (native HTML-Dialog-Top-Layer). Das Home-Assistant-Dashboard selbst muss dafür nicht in den Bearbeitungsmodus versetzt werden.

## Neue Funktionen

- Gerätevorlagen aus der Bibliothek hinzufügen, frei verschieben und die Breite/Höhe über Eigenschaftsfelder oder Ziehgriff anpassen.
- Geräte ohne massive Umrandung, mit dezentem Boxhintergrund.
- **Individuelle, frei positionierbare Anschlüsse** an jeder Komponente (links/rechts/oben/unten, prozentuale Höhe); neue Anschlüsse können hinzugefügt oder entfernt werden.
- **Vorlauf** rot, **Rücklauf** blau, Strom gelb. Jede Leitung ist eigenständig mit eigenen Endpunkten und eigenem Leitungsverlauf.
- Leitungsbreite zwischen 1 und 24 px.
- Wegpunkte einer Leitung lassen sich mit der Maus oder per Touch verschieben; weitere Wegpunkte über Eigenschaften ergänzen.
- Temperatursensoren können **an Leitungen** angelegt, Home-Assistant-Entitäten zugeordnet und entlang einer Leitung positioniert werden.
- Schichtspeicher enthalten mehrere frei anpassbare Temperaturzonen, jeweils mit eigenem Sensor, Label und Messhöhe.
- Temperaturfarben im Speicher: unter 25 °C blau, 25–35 °C hellblau, 35–45 °C türkis, 45–55 °C gelb, 55–65 °C bernstein, 65–75 °C orange, ab 75 °C rot.
- Keine Entität zugeordnet? Dann neutraler Speicherkörper; niemals Demo-Temperaturen als Livewerte ausgeben.

## Einschränkungen dieser Testversion

**Noch kein zentrales Speichern in Home Assistant.** Der direkte Karteneditor speichert seine Konfiguration aktuell in `localStorage` des jeweiligen Browsers, getrennt nach `project_id`. Diese Änderungen erscheinen **nicht automatisch** auf anderen Tablets/PCs. Browserdaten können gelöscht werden. Bitte JSON regelmäßig exportieren. Das ist ausdrücklich eine Zwischenlösung; zur dauerhaften geräteübergreifenden Speicherung wird eine Home-Assistant-Custom-Integration erforderlich.

Das ältere Feld `plant` in der Kartenkonfiguration wird bei erstmaligem Öffnen in das neue Modell migriert. Vorhandene Custom-Card-Installationen werden nicht automatisch verändert, bis die neue JavaScript-Datei auf HA OS installiert wird.

Die Anschlusskompatibilität ist **nur eine einfache Strukturprüfung**. Die Ansicht ist keine Hydraulik-/Elektroplanung und übernimmt keine Sicherheits- oder Kesselsteuerung.

## Windows-Build

```powershell
git status --short
git pull
npm install
npm run build
```

Danach `dist-card/energy-studio-card.js` auf HA OS unter
`/config/www/energy-studio/energy-studio-card.js` ersetzen.
Die Frontend-Ressource im HA-Dashboard auf `/local/energy-studio/energy-studio-card.js?v=4` setzen, Seite mit Strg+F5 neu laden.

## Bedienung

1. Die Energy-Studio-Karte im normalen Home-Assistant-Dashboard öffnen.
2. Oben rechts auf **Bearbeiten** klicken.
3. Links Komponenten hinzufügen.
4. Zum Verschieben das Objekt anfassen, zum Skalieren den gelben Griff unten rechts ziehen.
5. Für neue Leitungen den farbigen Anschluss des ersten Objekts anklicken, danach den Anschluss des zweiten.
6. Leitung auswählen, Eigenschaften rechts setzen und bei Bedarf **Leitungssensor** hinzufügen.
7. Bei Schichtspeichern Temperaturmesspunkte hinzufügen und gewünschte `sensor.*`-Entität zuordnen.
8. **Speichern** im Editor drücken und zur Absicherung **JSON** herunterladen.

## Technische Folgearbeiten

1. Backend für HA-gespeicherte Anlagenkonfiguration und mehrere Karteninstanzen.
2. Editor-Zoom/Pan, flexibler Rasterabstand, Undo/Redo.
3. Präzisere Porttypen inkl. Wärmetauscher-, Vierwegeventil-, Stromkreis- und Mehrschichtanschlüsse.
4. Benutzerdefinierte Temperatur-Farbskalen und Heizkreislogik.
5. Responsive Editor-Optimierung speziell für Wandtablets.
