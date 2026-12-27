# Spanisch-Lernhilfe

Statische Lern-Website für Spanisch an der AHS-Oberstufe (5.–7. Klasse, Ziel B1 zur Matura):
Erklärungen, Übungen, Mini-Tests, Vokabeltrainer (Leitner), Verbtabellen, Zeitenübersicht, Textsorten.

## Starten

```bash
npm install
npm run dev
```

Dann http://localhost:5173 im Browser öffnen. Hinein kommt man nur mit einem Schulkonto (Microsoft 365). Dafür braucht es eine
Datei `.env` (Vorlage: `.env.example`); die ganze Einrichtung steht in [docs/AUTH-SETUP.md](docs/AUTH-SETUP.md).

## Prüfen & bauen

```bash
npm test        # prüft alle Inhalte und die Antwortprüfung
npm run build   # erzeugt dist/
npm run preview # gebaute Seite lokal ansehen
```

## Nutzung

Die Seite enthält Inhalte aus den Schulbüchern *Nuevas Perspectivas* (VERITAS) und ist für den privaten Gebrauch
gedacht: online über GitHub Pages (für Suchmaschinen gesperrt, Link nicht weitergeben) oder lokal mit `npm run dev`.

Mehr Details (Datenmodell, Regeln für neue Inhalte): siehe [CLAUDE.md](CLAUDE.md) und [docs/PLAN.md](docs/PLAN.md).
