# Energy Studio – Grafischer Anlageneditor (v0.3 Teststand)

Der Anlageneditor ist jetzt im **visuellen Karteneditor von Home Assistant** integriert.

## Update auf HA OS

1. Auf dem Windows-PC in VS Code:
   ```powershell
   git status --short
   git pull
   npm install
   npm run build
   ```
2. Die Datei `dist-card/energy-studio-card.js` auf HA OS unter
   `/config/www/energy-studio/energy-studio-card.js` **ersetzen**.
3. In HA unter **Einstellungen → Dashboards → Ressourcen** die URL
   `/local/energy-studio/energy-studio-card.js?v=3` als **JavaScript-Modul** eintragen, falls zuvor `?v=2` verwendet wurde.
4. Browser mit Strg+F5 aktualisieren.
5. Das bestehende Dashboard bearbeiten, bei der Energy-Studio-Karte **Bearbeiten** wählen. Der grafische Anlageneditor ist Teil des Kartenkonfigurationsdialogs.

## Bedienung

- Links Komponente auswählen (31 Typen), um sie hinzuzufügen.
- Auf der Arbeitsfläche per Maus oder Touch verschieben (5-Pixel-Raster).
- `Verbinden` anklicken, Quell- und Zielobjekt auswählen. Es erfolgt eine einfache Anschlusskategorie-Prüfung.
- Leitung anklicken, um zwischen Vorlauf und Rücklauf zu unterscheiden; Leitungsweg über die X-Position anpassen.
- Objekt anklicken, um es umzubenennen, einer HA-Entität zuzuordnen oder zu löschen.
- JSON-Export/-Import für Übertragung einer Anlagenkonfiguration.
- **Übernehmen** klicken, dann den Home-Assistant-Kartendialog und zuletzt das Dashboard speichern.

## Persistenz

Die gesamte Anlagenstruktur wird aktuell in der **Lovelace-Kartenkonfiguration** gespeichert. Damit ist sie über den HA-Dashboard-Speichermechanismus und die regulären HA-Backups erfasst (bei korrekter Einbindung in ein gesichertes Dashboard). **Noch keine** unabhängige zentrale Anlagenkonfiguration über mehrere Karten hinweg.

## Einschränkungen

- Aktuell sind die Vor-/Rücklauf-Optionen Darstellungsangaben; keine Prüfung realer hydraulischer Verträglichkeit.
- Nur je ein vereinfachter Ein-/Ausgang pro Komponente, keine frei definierbaren Anschlusspositionen.
- Leitungsführung hat noch keine interaktiven Wegpunkte, sondern einen veränderbaren Knickpunkt.
- Editor befindet sich im **Kartenbearbeitungsdialog** von HA, nicht als dauerhaft aktiver Editiermodus in der laufenden Karte.
- Anzeige auf Tablet und PC vollständig, schmale Karten zeigen eine kompakte Ansicht.
- Keine realen Kesselsteuerungen, keine HA-Backend-Integration; keine sicherheitskritischen Eingriffe.
- GitHub Actions prüft den Build und archiviert das Kartenbundle.
