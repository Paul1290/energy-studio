# Energy Studio

Ein modularer Energie- und Heizungsanlageneditor für Home Assistant.

**Status: v0.1 – lokaler Entwicklungsprototyp.** Es gibt einen grafischen Editor mit Demoanlage, 31 Gerätevorlagen, Drag & Drop, typisierten Verbindungen sowie JSON-Import und -Export. Noch keine Home-Assistant-Anbindung oder Anlagensteuerung.

## Jetzt auf Windows starten

PowerShell im Projektordner öffnen:

```powershell
npm install
npm run dev
```

Danach die von Vite angezeigte Adresse im Browser öffnen (normalerweise http://localhost:5173).

### Bestehendes leeres lokales Git-Repository verbinden

Wenn `git init -b main` bereits ausgeführt wurde und lokal noch keine Commits existieren:

```powershell
git remote add origin https://github.com/Paul1290/energy-studio.git
git fetch origin
git switch -C main --track origin/main
```

Falls `origin` bereits existiert, diesen Schritt nicht erneut ausführen, sondern `git remote -v` prüfen.

## Architektur

- `src/`: React + TypeScript + XYFlow-Editor.
- `src/model.ts`: Gerätevorlagen und Anlagen-Datenmodell.
- `docs/ARCHITECTURE.md`: Entscheidungen, Grenzen und nächste Ausbaustufen.
- `custom_components/energy_studio/`: Reservierter Ordner für die geplante Home-Assistant-Integration (noch **nicht** installieren).

## Grundprinzipien

- Komponenten, Verbindungen und Layout statt fest programmierter Anlagen.
- Spätere Konfiguration über die Oberfläche statt über Quellcode.
- Eine Anlagenstruktur für PC, Tablet und Smartphone.
- Keine verpflichtende Cloud.
- Bestehende Home-Assistant-Automationen und sicherheitsrelevante Regelungen bleiben unabhängig.

## Sicherheit

Die Werte im Prototyp sind keine Live-Messwerte. Er hat keinen Zugriff auf Home Assistant. Die Anschlussprüfung ist keine technische Prüfung der realen Hydraulik. Niemals HA-Tokens, Zugangsdaten oder persönliche Anlagenkonfigurationen in Git speichern.
