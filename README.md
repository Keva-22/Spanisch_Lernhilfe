# Spanisch-Lernhilfe

Statische Lern-Website für Spanisch an der AHS-Oberstufe (5.–7. Klasse, Ziel B1 zur Matura):
Erklärungen, Übungen, Mini-Tests, Vokabeltrainer (Leitner), Verbtabellen, Zeitenübersicht, Textsorten.

## Starten

```bash
npm install
npm run dev
```

Dann die angezeigte Adresse (meist http://localhost:5173) im Browser öffnen.

## Prüfen & bauen

```bash
npm test        # prüft alle Inhalte und die Antwortprüfung
npm run build   # erzeugt dist/
npm run build:file # ganze Lernbox als eine Datei: dist/Spanisch-Lernbox.html
npm run preview # gebaute Seite lokal ansehen
```

## Nutzung

Die Seite enthält Inhalte aus den Schulbüchern *Nuevas Perspectivas* (VERITAS) und ist für den privaten Gebrauch
gedacht: online über GitHub Pages (für Suchmaschinen gesperrt, Link nicht weitergeben) oder offline mit
`npm run dev` bzw. `dist/Spanisch-Lernbox.html` per Doppelklick (Datei nicht weitergeben).

Mehr Details (Datenmodell, Regeln für neue Inhalte): siehe [CLAUDE.md](CLAUDE.md) und [docs/PLAN.md](docs/PLAN.md).
