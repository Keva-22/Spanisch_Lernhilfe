# CLAUDE.md – Arbeitsanleitung für dieses Projekt

Spanisch-Lernbox: statische Website (Vite + React + TypeScript, HashRouter) für Spanisch an der
AHS-Oberstufe in Österreich (2. lebende Fremdsprache ab der 5. Klasse, Ziel B1 zur Matura).
Aufbau wie die Vorlage „Lernbox" des Nutzers (Gestaltung: Abschnitt „Design"): Tabs **Vokabeln · Grammatik · Schreiben · Plan · Mehr**,
Band-Umschalter (*Nuevas Perspectivas* A1–A2 · A2+ · B1 · eigene Wortfelder), Unidad-Chips in den Buchfarben.
Grammatik-Tab: **Unidades** (Themen des Bandes in den Buchfarben) · **Themen** (alle Einheiten in neun Farben) · **Verben** (Trainer, Tabelle).
Plan, Reihenfolge und Status aller Inhalte: **docs/PLAN.md** (dort Häkchen setzen).

## Grundregeln

- Mit dem Nutzer **knapp auf Deutsch** kommunizieren. Nach jedem größeren Schritt eine Zeile `✅ …`.
- Alle sichtbaren Texte und Erklärungen **Deutsch**; Code, Dateinamen, IDs und Routen **Englisch**.
- Spanisch = **Spanien-Spanisch** inkl. *vosotros* (z. B. *el ordenador, el móvil, el coche, el zumo, conducir*).
  Lateinamerikanische Varianten höchstens als Hinweis.
- Erlaubte Pakete: Vite-Template react-ts, `react-router-dom`, `vitest`; für den Login nur das SDK des gewählten Anbieters.
  Alles andere → vorher fragen.
- **Login & Sync (Auftrag vom 27.12.2026):** Pflicht-Login mit dem Schul-Microsoft-Konto, Fortschritt pro Konto. Die frühere Regel
  „kein Backend, kein Login, keine externe API“ gilt dafür nicht mehr. Plan, Regeln und Stand: **docs/AUTH-PLAN.md**.
  Das Repo ist öffentlich: Secrets und Admin-Schlüssel **nie** in Repo oder Frontend; Schul-Domain und Tenant-ID nur als Platzhalter.
- Weiterhin kein Tracking, keine weiteren externen Dienste, kein UI- oder CSS-Framework. Code schlicht halten.
- **Vorher fragen:** Dateien löschen, Datenmodell (`src/content/types.ts`) ändern. Bei Login & Sync zusätzlich: Push, Deploy,
  kostenpflichtige Dienste, spätere Änderungen am Datenbankschema.
  Bei Inhalten ist der Push nach jeder Phase/Einheit freigegeben (jeder Push auf `main` aktualisiert die Online-Version).
- **Online-Version auf ausdrücklichen Wunsch des Nutzers (8.12.2026):** Die Seite enthält Inhalte aus *Nuevas Perspectivas*
  (Veritas, Prüfexemplare) und ist trotzdem auf GitHub Pages online – der Nutzer kennt das Risiko. Deshalb `noindex`
  in `index.html` behalten und den Link nirgends verbreiten. Lokal: `npm run dev` (für den Login braucht es `.env`).
- Fehler nach 2 Versuchen nicht gelöst → stoppen und Problem beschreiben.
- Commit nach jeder Einheit; Commit-Nachrichten auf Deutsch, kurz.

## Befehle

| Befehl | Zweck |
|---|---|
| `npm run dev` | Entwicklungsserver (http://localhost:5173 – fester Port, nur diese Adresse ist beim Login erlaubt) |
| `npm test` | Vitest: Inhalte + Antwortprüfung (muss grün sein) |
| `npm run build` | Typecheck + Build nach `dist/` (muss fehlerfrei sein) |
| `npm run lint` | oxlint |

## Struktur

```
src/content/           Inhalte (nur Daten, kein UI)
  types.ts             Datenmodell
  meta.ts              Klassen (grades), Bereiche (areas), Bände (books), Teile der Vokabelliste (partLabels)
  index.ts             sammelt units/, vocab/, text-types/, book/ automatisch ein (import.meta.glob)
  book/<id>.ts         eine Datei pro Buch-Unidad (z. B. b1-u4): Inhaltsverzeichnis, Vokabeln, Themen, „Wort zu viel"
  units/<id>.ts        eine Datei pro Grammatik-Einheit (Grammatik oder Typische Fehler)
  themes.ts            die neun Grammatik-Themen: Titel, Beispiel, Farbe, Einheiten
  vocab/<id>.ts        eine Datei pro eigenem Wortfeld
  text-types/<id>.ts   eine Datei pro Textsorte (Aufbau, Redemittel, Mustertexte, Checks)
  verbs.ts             Verbtabellen (einfache Zeiten ausgeschrieben; Imperativ für 5 Personen wird gebildet)
  tenses.ts            Zeitenübersicht
  content.test.ts      Inhaltsprüfung
src/lib/               Logik: answer.ts (Antwortprüfung), vocab.ts (Karten, Varianten), progress.ts (Fortschritt),
                       settings.ts (Ansicht), stored.ts (gespeicherte Daten prüfen), shelf.ts (Band/Unidad-Auswahl, ?u=-Links), plan.ts (Lernplan),
                       grammar.ts (Buchthemen, ihre Links, Verweise auf Einheiten), color.ts (Farben aus den Daten),
                       media.ts (großer Monitor, zwei Heftseiten),
                       writing.ts (Schreibtrainer, „Wort zu viel"), verbs.ts (Trainer, Imperativ),
                       auth.ts (Login-Logik + Tests), session.ts (Login im Browser, useAuth), auth-config.ts (Schlüssel-Prüfung) …
src/index.css          gesamte Gestaltung (Abschnitt „Design")
src/components/        Layout (Kopf, Countdown, Tabs), vocab/, grammar/, writing/, Übungstypen (tasks/), TestRunner,
                       AuthGate (zeigt ohne Anmeldung nur die Login-Seite) …
src/pages/             eine Datei pro Route (VocabPage = Tab Vokabeln auf „/"); LoginPage = Login-Seite ohne Anmeldung
src/assets/fonts/      Bree Serif + Fira Sans (lokal, SIL OFL – keine Verbindung zu Google)
materialien/           eigene Unterlagen des Nutzers (Quelle, wird nicht angezeigt)
docs/PLAN.md           Plan mit IDs und Status
docs/AUTH-PLAN.md      Login mit Schulkonto und Sync: Plan, Regeln, Entscheidungen
docs/AUTH-SETUP.md     Login einrichten: Klick-Anleitung für Supabase, Microsoft, GitHub + Fehlersuche
supabase/login.sql     Datenbank: wer hinein darf, Profile, Zugriffsregeln (führt der Nutzer im SQL Editor aus)
.env.example           Vorlage für .env (zwei öffentliche Werte; .env selbst steht in .gitignore)
```

**Neuer Inhalt = neue Datei.** Kein Umbau, keine Registrierung. Die ID muss vorher in `docs/PLAN.md`
stehen (der Test prüft das), nach Fertigstellung Status auf ✅ setzen (wird ebenfalls geprüft; 🧪 = teilweise).
Buch-Unidades verweisen in `grammar` auf Einheit-IDs aus dem Plan – auch auf noch nicht geschriebene
(der Grammatik-Tab zeigt dann „Noch in Arbeit"). Eine neue Grammatik-Einheit kommt außerdem in ein Thema in
`src/content/themes.ts` (daher kommt ihre Farbe; der Test prüft das).
**Klasse 8:** Eintrag in `grades` (`src/content/meta.ts`) + Inhalte mit `grade: 8` + Zeilen im Plan.

## Design („Korrekturrand")

Die rote Linie der Karteikarte läuft durch die ganze Seite wie der Rand einer korrigierten Schularbeit: links Nummer, Zeichen
(richtig, fast, falsch) oder Lautsprecher, rechts der Satz. Alles steht in `src/index.css`: Variablen → Grundelemente → Seiten → Druck.

- **Nur Variablen** für Farben (immer `light-dark()`), Schriftgrößen, Abstände (`--space-1…7`), Ecken (`--radius-paper`, `--radius-control`).
- **Jede Farbe hat eine Aufgabe:** Blau `--es` = Spanisch · Schwarz `--ink` = Text, Knöpfe, Auswahl · Rot `--margin` = Rand und Countdown
  (nie kleiner Text) · Grün/Ocker/Rot = richtig/fast/falsch, **immer mit Zeichen**, nie nur Farbe · Unidad- und Themen-Farben nur aus den Daten (`--uc`, `--mark`; Helfer in `color.ts`).
- **Zwei Farbzeichen in der Grammatik:** Reiter mit Linie (`.unit-band`, `.unit-tab`) = Unidad, wie im Buch · Textmarker (`.mark-band`, `<Marker unit>`)
  = Grammatik-Thema, auf jeder Seite gleich (Vergangenheit ist überall orange). Für nichts anderes verwenden.
- **Schrift:** Bree Serif für Titel und Spanisch (`.es`), Fira Sans für Deutsch und Bedienung. Kursives in den Inhalten ist Spanisch:
  Texte aus `src/content` immer mit `<Rich>` ausgeben.
- **Bedienung:** wenige Möglichkeiten → `.segmented`; Unidades → `UnitChips` (Register); mehrere wählen → `.chip.multi`;
  nächster Schritt → **ein** gefüllter Knopf (`.btn-primary`); Listen von Seiten → `.menu`; Links in einer Reihe → `.links`.
- **Rand:** `.ruled` (dazu `.numbered` oder `data-no` für Nummern), `.task-list` mit `.ok/.mid/.bad`, `.callout`, `.form-list`, `table.forms`.
- **Zeichen:** `<i className="icon">` bzw. `--icon-…` (CSS-Masken; neue auch in die `forced-colors`-Regel). Keine Emojis, keine Pfeile in Links.
- **Große Monitore** (Fenster ab 1500 px, Abschnitt in `index.css` und `WIDE` in `media.ts`): Das Heft ist aufgeschlagen. Nebeneinander
  liegt, was sonst untereinander steht; Textzeilen werden nicht länger. Aufgabenlisten: Klasse `.spread` + `style={spread(n)}`
  (erst links hinunter, dann rechts). Ab 2100 px werden vor allem die Variablen größer. Feste Schriftgrößen darum immer als Variable.
- **Mindestens:** Tippflächen 44 px (`--touch`), Felder mit 16 px Schrift, höchstens rund 70 Zeichen je Zeile (`--measure`), Kontrast nach
  WCAG AA, sichtbarer Fokus, `prefers-reduced-motion`. Nach Änderungen bei 375, 820, 1440, 1920 und 2560 px hell und dunkel ansehen: kein Querscrollen.
- Klassennamen gelten überall – vor einem neuen Namen mit `grep` prüfen, ob es ihn schon gibt.

## Datenmodell (Kurzfassung, Details in `src/content/types.ts`)

```ts
Unit {
  id, title, subtitle, grade, area: 'tenses' | 'grammar' | 'mistakes', cefr, order,  // order = Nr. im Plan
  prerequisites: string[],   // Unit-IDs
  keywords?: string[],       // für die Suche
  summary: Block[],          // „Auf einen Blick" (druckbar; erscheint auch im Grammatik-Tab)
  explanation: { title, blocks: Block[] }[],
  examples: { es, de }[],    // 8–12 (Typische Fehler: ≥ 4)
  exercises: Exercise[],     // { id: '<unit-id>-e1', level: 'easy'|'medium'|'hard', instruction, tasks }
  test?: Task[],             // Mini-Test: genau 10 (bei Typische Fehler optional)
}
Block = text | table { head, rows, caption? } | list | checklist | tip | warning
Task  = gap | choice | table | match | order | fix | translate   (+ reason, points?, instruction?)
BookUnit { id: 'b1-u4', book: 'a1a2'|'a2p'|'b1', label: 'Unidad 4', short: 'U4', order, title, color,
           themes, goals (→ Selbsteinschätzung), grammar: { label, units: string[] }[], culture?, pages?,
           words: BookWord[], topics?: TopicCard[], extraWord?: { title, lines: [Zeile, Wort | ''][] } }
BookWord  { es (wie im Buch), de, part: 'L'|'E'|'P'|'A', passive?: true (im Buch kursiv), accept? }
TopicCard { title, items? | proCon?: { pro, con } | table?: { head, rows } }   // Themen-Baukasten
VocabField { id, title, grade, cefr, order, words: Word[] }      // 30–50 Wörter
Word  { es, de, pos, example?, accept? }
TextType { id, title, grade, cefr, order, description, structure: TextPart[], variant?, phrases, model?, models?,
           highlight?, checklist, words?: [min, max], template?, checks? }
```

Choice-Aufgaben einer Einheit (Übungen + Mini-Test) bilden das **Schnell-Quiz** im Grammatik-Tab – darum
in jeder Einheit genug gute `choice`-Aufgaben mit kurzer Begründung.

Inline-Formatierung in allen Texten: `**fett**`, `*kursiv*` (spanische Wörter im deutschen Text),
`~~falsch~~` (durchgestrichen, für falsche Formen). Nicht verschachteln. „Einheit 7.4“ oder „(→ 8.1)“ wird in
Erklärungen und Tipps von selbst zum Link (nicht in Aufgaben – ein Link würde dort den Test abbrechen).

### Aufgabentypen

| type | Felder | Hinweise |
|---|---|---|
| `gap` | `text` mit genau einem `___`, `hint` („ir, yo"), `answers` | Hinweis = Infinitiv + Person |
| `choice` | `prompt` (darf `___` enthalten), `options`, `answer` | Optionen werden gemischt; nur **eine** darf richtig sein |
| `table` | `verb`, `tense`, `forms` (6: yo … ellos), `given?` (vorausgefüllte Zeilen) | |
| `match` | `pairs: [links, rechts][]` | ≥ 3 Paare, beide Seiten eindeutig |
| `order` | `words` (richtige Reihenfolge, klein, ohne Satzzeichen), `answers?` (weitere Reihenfolgen), `de?` | |
| `fix` | `wrong` (genau ein Fehler), `answers` | `wrong` darf nicht als richtig gelten (Test) |
| `translate` | `de`, `answers`, `free?` | `free: true` = Musterlösung + Selbstbewertung; nicht im Mix-Test |

`reason` ist Pflicht: kurze Begründung, z. B. „*ayer* → abgeschlossen → **Indefinido**". Sie erscheint nach jedem Prüfen.
Mini-Test-Aufgaben bekommen `instruction`, wenn die Standard-Anweisung nicht eindeutig ist
(z. B. „Setze das Verb im Pretérito indefinido ein.").

### Antwortprüfung (`src/lib/answer.ts`)

- egal: Groß-/Kleinschreibung, Leerzeichen, Satzzeichen (¿ ¡ ? ! . , ; : …)
- Subjektpronomen optional (*yo hablo* = *hablo*), außer nach Präpositionen/Vergleichen (*para él*, *que yo*)
- mehrere Lösungen: alle in `answers` eintragen
- nur Akzent/Tilde falsch → `accent` („Fast – Akzent!"), zählt als falsch
- Vokabeln (Tipp-Modus): `el/la turista` akzeptiert auch *el turista* / *la turista*; `barato/-a` akzeptiert *barato* / *barata*;
  Klammerzusätze wie *(adj.)*, *(e → i)* sind optional; `A / B` und `x/y` gelten einzeln. Andere Varianten über `accept`.
  Fehlt nur der Artikel → „Artikel fehlt". DE-Antworten: eine der Bedeutungen genügt, Artikel/„jmd."/„sich" optional.

## Stilregeln für Erklärungen

1. Reihenfolge der Abschnitte (Grammatik): **Bildung** (regelmäßig → unregelmäßig) · **Verwendung & Signalwörter** ·
   **Unterschied zum Deutschen** · **Typische Fehler** · **Merkhilfe**. Vergleichs-Einheiten (6.4, 7.5, 7.8)
   zusätzlich mit `checklist` („Entscheidungs-Checkliste": nummerierte Fragen, die zur Lösung führen).
2. „Auf einen Blick" = nur das Nötigste zum Ausdrucken: Formentabelle(n) + Wann/Signalwörter in einer kurzen Liste.
3. Kurze Sätze, Du-Form, schülergerecht. Fachbegriffe deutsch (Stamm, Endung, Signalwort); spanische Wörter *kursiv*.
4. Jede Regel mit einem kurzen spanischen Beispiel. Falsch → richtig immer als `~~falsch~~ → *richtig*`.
5. Tabellen schmal halten (max. 4–5 Spalten), Personen als `yo, tú, él/ella/usted, nosotros/-as, vosotros/-as, ellos/ellas/ustedes`.
6. `tip` = Merkhilfe/Eselsbrücke, `warning` = typischer Fehler.
7. Beispielsätze: Alltag von Jugendlichen in Österreich/Spanien, Deutsch natürlich (österreichisch ok: „Schularbeit", „auf Urlaub").
8. Personen-, Orts- und Firmennamen frei erfunden oder allgemein bekannt; keine echten Schüler:innen.

## Qualitätsregeln (vor jedem Commit)

- `npm test` und `npm run build` grün.
- Umfang je Grammatik-Einheit: 3 Stufen × ≥ 8 Aufgaben, ≥ 3 Aufgabentypen, Mini-Test mit 10 Aufgaben, 8–12 Beispiele.
  Typische Fehler: Stufen leicht + mittel × ≥ 8 Aufgaben, ≥ 2 Typen.
- **Jede spanische Form gegenlesen:** Akzente (auch *fui, dio, vio* ohne Akzent), unregelmäßige Formen, *vosotros*-Formen,
  Genus-/Numerus-Angleichung, Rechtschreibung (*-qué, -gué, -cé*), ¿/¡ am Satzanfang.
- **Jede Lücke eindeutig:** Infinitiv + Person im Hinweis, Signalwort im Satz, Zeit in der Arbeitsanweisung.
  Wenn trotzdem mehrere Lösungen korrekt sind → alle in `answers` (z. B. *lo/le* für männliche Personen, *quizá/quizás*).
- Multiple Choice: Ablenker dürfen nicht in einer anderen Lesart richtig sein (Person im Satz festlegen, z. B. „(tú)").
- Übersetzungen: nur kurze Sätze automatisch prüfen und alle natürlichen Wortstellungen in `answers` aufnehmen;
  längere Sätze als `free: true`.
- Antwortposition und Schwierigkeit mischen; Begründungen kurz (1 Satz) und konkret.
- Nach der Einheit: in `docs/PLAN.md` Status ☐ → ✅, Commit „Einheit 5.3 ser, estar & hay", Push,
  Ausgabe `✅ [Einheit] – [Anzahl Übungen/Aufgaben/Vokabeln]`.

## Material aus `materialien/` einpflegen

1. Datei ansehen (PDF/Foto/Text). Personenbezogenes (Namen, Noten) **nie** übernehmen.
2. Zuordnen: Welche Klasse, welche Einheit/welches Wortfeld aus `docs/PLAN.md`? Neues Thema → zuerst Zeile im Plan
   ergänzen (mit Nutzer abstimmen).
3. **Vokabellisten:** Wörter in das passende `src/content/vocab/<id>.ts` übernehmen (Nomen mit Artikel, Adjektive als
   `…o/-a`, mehrdeutige Wörter mit Beispielsatz). Eigene Listen haben Vorrang vor meinen Vorschlägen; 30–50 Wörter pro
   Feld – größere Listen auf zwei Felder aufteilen (im Plan ergänzen).
4. **Arbeitsblätter/Schularbeiten:** Aufgabentypen und Schwerpunkte übernehmen, Sätze **nicht wörtlich kopieren**
   (Urheberrecht), sondern eigene Aufgaben im selben Stil schreiben. Häufige Fehler daraus als `warning`-Blöcke
   oder Fehler-Aufgaben (`fix`) aufnehmen.
5. Reihenfolge/Schwerpunkte laut Material im Plan anpassen (Nr. bzw. `order`).
6. Tests, Build, Commit wie oben.

## Fortschritt (localStorage)

Schlüssel `spanisch-lernhilfe:progress:v1` (nur ergänzen, nie umbenennen): Übungen, Tests, Mix-Test,
Vokabeln wie in der Vorlage `words[<unidad>|<es>] = 1 (unsicher) | 2 (gewusst)`, eigene Wörter (`own|<id>`),
Schularbeit (`exam`: Datum + Unidades), abgehakter Lernplan, Selbsteinschätzung, Entwürfe, Bestwerte.
Ansicht (Band, Unidad, Filter, Modus, Bereich der Grammatik) separat unter `spanisch-lernhilfe:ui:v1`.
Beim Laden prüfen `cleanProgress`/`cleanSettings` jeden Wert (Unpassendes fällt weg – ein falscher Wert darf die Seite
nicht weiß lassen); **neue Felder dort mitprüfen.** Stürzt eine Seite trotzdem ab, zeigt `ErrorBoundary` Fehlertext und
Reparatur-Knöpfe (Startseite, Ansicht zurücksetzen, alles zurücksetzen).
Übungs-, Unidad- und Wortfeld-IDs **nie umbenennen**; das spanische Wort (`es`) ist Teil des Vokabel-Schlüssels –
Tippfehler darin dürfen korrigiert werden, der Lernstand dieses einen Worts beginnt dann neu.

## Login

- **Wer hinein darf, entscheidet nur der Server:** Supabase prüft den Tenant, `supabase/login.sql` prüft Tenant-ID, Herkunft (`idp`) und
  E-Mail-Domain – vor der Kontoanlage und bei jedem Datenzugriff. Das Frontend zeigt nur an.
- Browser-Einträge: `spanisch-lernhilfe:auth:v1` (Sitzung der Bibliothek) und `spanisch-lernhilfe:account:v1` (angemeldetes Konto) – nie umbenennen.
  Ändern darf sie nur der Tab, in dem man sich an- oder abmeldet; andere Tabs lesen mit (`sync`).
- Antworten 402, 429 und 5xx gelten als „kein Internet“ und dürfen niemanden abmelden (`isOutage`).
- `vite.config.ts` bricht Start und Build ab, wenn in `VITE_…` ein geheimer Schlüssel steht. Diese Prüfung nicht umgehen.

## Deploy

`.github/workflows/deploy.yml` testet, baut und veröffentlicht die Seite bei jedem Push auf `main` auf GitHub Pages
(Settings → Pages → Source: „GitHub Actions“). Das ist der **einzige** Pages-Workflow – keine weiteren anlegen
(ein Workflow, der das Repo ungebaut hochlädt, zeigt nur eine weiße Seite). Die zwei Login-Werte kommen aus den GitHub-Variablen;
fehlen sie, bricht der Deploy ab und die alte Version bleibt online. Ob das Repo privat ist, entscheidet der
Nutzer; Pages mit privatem Repo braucht GitHub Pro.
