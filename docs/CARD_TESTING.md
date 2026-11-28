# Erste Lovelace Custom Card — Testanleitung (experimentell)

## 1. Windows: GitHub-Änderungen holen

```powershell
cd $HOME\Development\energy-studio
git pull
npm install
npm run build:card
```

Der geplante Build erzeugt `dist-card/energy-studio-card.js`.

## 2. Die bestehende Demo öffnen

```powershell
npm run dev
```

Der lokale Browsereditor bleibt davon unabhängig.

## 3. Testinstallation in Home Assistant (freiwillig)

**Achtung: experimenteller Stand, nicht produktiv.** Nur dann testen, wenn der Karten-Build fehlerfrei war.

- In HA OS über File Editor/Studio Code Server das Verzeichnis `/config/www/energy-studio/` anlegen.
- `dist-card/energy-studio-card.js` dort hineinkopieren.
- In Home Assistant unter Einstellungen > Dashboards > Ressourcen eine JavaScript-Modul-Ressource eintragen: `/local/energy-studio/energy-studio-card.js?v=2`.
- Im Dashboard eine manuelle Karte mit folgendem Test-YAML anlegen:

```yaml
type: custom:energy-studio-card
title: Energy Studio
view: overview
```

Die Karte zeigt eine **Demo-Anlagenstruktur**. Messwerte erscheinen erst, wenn im grafischen Karteneditor passende Home-Assistant-Entitäten hinterlegt werden.

## Grenzen

- Der Karten-Build wurde nicht auf diesem Rechner ausgeführt bzw. auf HA OS verifiziert.
- Das Anlagenlayout ist derzeit fest als Demo voreingestellt; der Anlageneditor ist noch nicht integriert.
- Die Zuordnung von Entitäten in der Kartenkonfiguration ist ein erster Zwischenschritt.
- Keine Steuerfunktion, keine HA-Custom-Integration und keine zentrale Anlagenkonfiguration.
- Die volle grafische Anlagenansicht wird auf Tablet und PC angezeigt; bei schmalen Karten zeigt CSS eine kompakte Mobilansicht.
