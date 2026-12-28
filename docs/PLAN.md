# Spanisch-Lernbox – Plan (v2)

Private Lern-Website (Vite + React + TypeScript) für Spanisch an der AHS-Oberstufe, aufgebaut wie die
**Lernbox-Vorlage** (Schularbeit B1, Unidad 1–3) – jetzt mit **allen drei Bänden** von *Nuevas Perspectivas* Austria.
Spanien-Spanisch inkl. *vosotros*. **Nur privat** (Buchinhalte): lokal mit `npm run dev`, kein Deploy.

| Band | Buch | GERS | Klasse (ca.) | Unidades |
|---|---|---|---|---|
| 1 | *Nuevas Perspectivas A1–A2* | A1–A2 | 5.–6. | 1–9 |
| 2 | *Nuevas Perspectivas A2+* | A2+ | 6.–7. | ¡Ya sabemos mucho!, 1–9 |
| 3 | *Nuevas Perspectivas B1 (AHS)* | B1 | 7.–8. | ¡Ya sabemos mucho!, 1–6, Opción 1–3 |

- **Status:** ☐ offen · 🧪 teilweise (z. B. Vokabeln drin, Themen/„Wort zu viel" folgen) · ✅ fertig
- **Bereiche:** ZM = Zeiten & Modi · GR = Weitere Grammatik · TF = Typische Fehler
- **Freigegeben:** alle drei Bände · Lernbox-Stil · Datenmodell (Abschnitt 5) · Löschen der alten Seiten (Abschnitt 6) ·
  Reihenfolge A1–A2 → A2+ → B1 (Abschnitt 7) · Seite privat (kein Deploy) · Push nur bei privatem Repo.

## 1. Aufbau der Seite (wie die Vorlage)

- **Kopf:** Titel, gewählter Stoff (z. B. „B1 · Unidad 4–6"), Countdown „12 Tage bis zur Schularbeit" (Datum im Plan-Tab).
- **Band-Umschalter:** A1–A2 · A2+ · B1 · Wortfelder (meine 8 Themenlisten). Darunter Unidad-Chips in den Buchfarben + „Eigene".
- **Tabs:**
  1. **Vokabeln** – Filter: Unidad, Teil (Lektion · Ejercicios · ¡A profundizar! · ¡Acuérdate!), Richtung ES→DE / DE→ES,
     „nur offene Wörter", „ohne passive". Modi: **Karteikarten** (gewusst / unsicher), **Quiz** (4 Antworten), **Tippen**
     (Akzent-Tasten, Artikel-Hinweis), **Liste zum Abdecken** (+ Suche, Drucken). Seitenleiste: „Gewusst" pro Unidad,
     **eigene Vokabeln** aus dem Unterricht.
  2. **Grammatik** – drei Bereiche: **Unidades** (Grammatik des Bandes wie im Buch-Inhaltsverzeichnis, Neues fett; ein Thema
     öffnet „Auf einen Blick" + Schnell-Quiz, Links zu Erklärung, Übungen (3 Stufen) und Mini-Test) · **Themen** (alle Einheiten
     in neun Farben, z. B. Vergangenheit orange – dieselbe Farbe auf der Erklärungsseite und bei den Verbformen) · **Verben**
     (**Konjugations-Trainer**, Zeiten wählbar, inkl. Imperativ bejaht/verneint, und **Verbtabelle**, 36 Verben).
  3. **Schreiben** – Textsorten der SRDP mit Aufbau (antippbare Teile → Redemittel), **Themen-Baukasten** pro Unidad,
     **Mustertexte** (Redemittel markierbar), **Schreibtrainer** (Wortzahl, Aufbau-Checks, Entwurf bleibt gespeichert),
     **„Wort zu viel"** (SRDP-Sprachverwendung).
  4. **Plan** – Schularbeit eintragen (Datum + Unidades) → **Lernplan** bis dahin (abhakbar) und **Selbsteinschätzung**
     (Kommunikationsziele + Grammatik der Unidades; „unsicher" führt direkt zum Üben).
  - **Mehr:** Zeitenübersicht, Typische Fehler, Mix-Test, Suche, Fortschritt.
- **Design:** Karteikarte mit roter Randlinie und Unidad-Reiter, Unidad-Farben wie im Buch, Bree Serif + Fira Sans
  (Schriftdateien lokal im Projekt, keine Verbindung zu Google), hell/dunkel automatisch, mobile first, druckbar.
  Regeln für Farben, Abstände und Bedienelemente: CLAUDE.md, Abschnitt „Design".

## 2. Bände & Unidades

Pro Unidad eine Datei `src/content/book/<id>.ts`: Themen, Kommunikationsziele, Grammatik → Einheiten,
Landeskunde, **Vocabulario cronológico** (ohne Beispielsätze, mit Teil und Passiv-Markierung),
ab A2+ zusätzlich Themen-Baukasten und ein „Wort zu viel"-Text.

### Band 1 – A1–A2

| Unidad | Titel | Themen | Grammatik → Einheit | ID | Status |
|---|---|---|---|---|---|
| 1 | Hola, ¿qué tal? | sich vorstellen, Herkunft, Sprachen | Subjektpronomen, *ser*, *llamarse* (5.2) · Fragen, *no* (5.10) · *este/esta es* (5.9) · Alphabet, Betonung (5.16) · Herkunft (5.15) | `a1a2-u1` | ✅ |
| 2 | ¡A comer! | Essen & Trinken, Tapas | Nomen, Artikel (5.1) · Verben auf *-ar* (5.2) · Zahlen 1–100, Mengen (5.17) · *te gusta/n* (5.8) | `a1a2-u2` | ✅ |
| 3 | En el instituto | Schule, Berufe | Berufe m/w, *al/del* (5.1) · Verben auf *-er/-ir* (5.2) · *tener, ir* (5.5) · *gustar* (5.8) | `a1a2-u3` | ✅ |
| 4 | Familia y amigos | Familie, Freunde | Adjektive (5.4) · Possessiv (5.9) · *¿quién? ¿cuándo?* (5.10) · Datum (5.17) · *conocer a* (6.10) · *lo/la* (6.5) | `a1a2-u4` | ✅ |
| 5 | Día a día | Tagesablauf, Uhrzeit | *hago, salgo* (5.5) · reflexive Verben (5.7) · Diphthong (5.6) · *querer, poder, tener que* (5.11) · *nunca* (5.10) · Uhrzeit (5.17) | `a1a2-u5` | ✅ |
| 6 | Tiempo libre | Freizeit, Verabredungen, Sport | *gustar, encantar, interesar* (5.8) · *estar* + Gerundio (5.12) · *decir, venir, jugar* (5.5, 5.6) · *ir a* + Inf. (5.11) | `a1a2-u6` | ✅ |
| 7 | Mi casa | Zimmer, Wohnung, Möbel | *gran, buen, mal* (5.4) · Vergleich, Superlativ (6.6) · *ser/estar/hay* (5.3) · Präpositionen (5.18) | `a1a2-u7` | ✅ |
| 8 | En la ciudad | Weg, Verkehrsmittel, Gebäude | *ser/estar/hay* (5.13) · *mucho, poco* (6.8) · *saber, seguir, repetir* (5.5, 5.6) · *en* + Verkehrsmittel, *para* + Inf. (5.18) · Zahlen ab 100 (5.17) | `a1a2-u8` | ✅ |
| 9 | De viaje | Reisen, Hotel, Bahn | *otro/-a* (6.8) · *¿cuál?* (5.10) · *preferir* (5.6) · *quería* (6.3) · Indefinido (6.2) | `a1a2-u9` | ✅ |

### Band 2 – A2+

| Unidad | Titel | Themen | Grammatik → Einheit | ID | Status |
|---|---|---|---|---|---|
| 0 | ¡Ya sabemos mucho! | Wiederholung Band 1 (im Buch ohne eigene Vokabelliste) | – | – | – |
| 1 | De modas y marcas | Kleidung, Farben, Wetter, Online-Shopping | Imperativ bejaht + Pronomen (6.9) · Adjektive (5.4) · Objektpronomen (6.5) · Demonstrativ (5.9) | `a2p-u1` | ✅ |
| 2 | Conocer América Latina | Länder, Reisen | Indefinido (6.2) · Perfecto (6.1) · Perfecto/Indefinido (6.4) · Relativpronomen (7.9) · *-ito/-ita*, Herkunftsadjektive (6.13) | `a2p-u2` | ✅ |
| 3 | Placeres y deberes | Sport, Freizeit, Hausarbeit | Indefinido, Perfecto (6.2, 6.1, 6.11) · Präpositionen (5.18) · *desde, desde hace, hace* (6.12) | `a2p-u3` | ✅ |
| P1 | ¡Preparémonos! 1 | Wiederholung U1–3, SRDP-Aufgaben, Blog | Wiederholung | `a2p-p1` | ✅ |
| 4 | Infancia y juventud | Kindheit, Jugend, früher/heute | Imperfecto, *cuando* (6.3) · *no … ni … ni* (5.10) · *soler* (7.7) | `a2p-u4` | ✅ |
| 5 | Las fiestas | Feste, Traditionen, Einladungen | Imperfecto/Indefinido (6.4) · *ir/venir, llevar/traer* (6.14) | `a2p-u5` | ✅ |
| 6 | El cuerpo y la salud | Körper, Krankheit, Gefühle, Ernährung | Imperativ bejaht (6.9) · verneint + Pronomen (7.6) · *acabar de* (7.7) · *doler* (5.8) · Presente de subjuntivo (7.4) | `a2p-u6` | ✅ |
| P2 | ¡Preparémonos! 2 | Wiederholung U4–6, SRDP-Aufgaben, E-Mail | Wiederholung | `a2p-p2` | ✅ |
| 7 | Conectarse con el mundo | Fernsehen, neue Medien | Condicional (7.2) · Subjuntivo (7.10) · *por/para* (7.8) | `a2p-u7` | ✅ |
| 8 | Descubrir un mundo nuevo | Migration, *espanglish* | Adverbien (6.7) · Subjuntivo (7.10) · *durante/mientras* (6.12) · Gerundio (7.7) · Vergangenheit (6.4) · Condicional (7.2) | `a2p-u8` | ✅ |
| 9 | El mundo del trabajo | Berufe, Bewerbung, Praktikum | Futuro (7.1) · Subjuntivo im Relativsatz (7.11) · *muy, demasiado, tanto* (6.8) | `a2p-u9` | ✅ |
| P3 | ¡Preparémonos! 3 | Wiederholung U7–9, SRDP-Aufgaben, Artikel | Wiederholung | `a2p-p3` | ✅ |

### Band 3 – B1

| Unidad | Titel | Themen | Grammatik → Einheit | ID | Status |
|---|---|---|---|---|---|
| 0 | ¡Ya sabemos mucho! | Wiederholung Band 2, Karibik, Zentralamerika | Wiederholung (6.1–6.4, 6.5, 5.8, 7.4, 7.10, 5.12, 7.7) | `b1-u0` | ✅ |
| 1 | Un viaje por España | Madrid, Comunidades, Canarias, Bilbao, Tourismus | Vergangenheit (6.4) · Futuro (7.1) · Pluscuamperfecto (7.3) · *conmigo/contigo* (6.5) · indirekte Rede (8.1) | `b1-u1` | ✅ |
| 2 | Convivencia | Wohnformen, WG, Familie, *hijos eternos*, Haustiere | Adjektive (5.4) · Subjuntivo-Formen (7.4) · Subjuntivo im Relativsatz (7.11) | `b1-u2` | ✅ |
| 3 | Salud y bienestar | Gesundheit, Ernährung, Sucht | Imperativ (6.9, 7.6) · Condicional (7.2) · Periphrasen mit Gerundio (7.7) | `b1-u3` | ✅ |
| 4 | ¡Cuidemos nuestro planeta! | Umwelt, Tiere, Energie, Verkehr, Recycling | Subjuntivo (7.4) · *cuando/mientras* + Subj. (7.11) · unpersönliche Ausdrücke, Gefühl (7.10) · *aunque* (7.5) | `b1-u4` | ✅ |
| 5 | Escuela de la vida | Schulsystem, Ausbildung, Jugendarbeitslosigkeit, Bewerbung | Subjuntivo: Hoffnung, Wille, Gefühl, Empfehlung (7.10) · *ponerse, volverse, hacerse* (8.2) · unpersönliche Formen (8.3) · Futuro perfecto (7.1) | `b1-u5` | ✅ |
| 6 | Arte y cultura | Kunst, Lesen, Kino, Architektur, Malerei | Passiv, *pasiva refleja* (8.3) · Imperfecto de subjuntivo + Bedingungssätze (8.4) | `b1-u6` | ✅ |
| O1 | Somos diferentes pero aún iguales | Stereotype, Klischees, Sprachen | keine neue Grammatik (Wiederholung: 7.5, 6.6) | `b1-o1` | ✅ |
| O2 | Un viaje por América Latina | Flaggen, Kuba, Feste in Panamá | keine neue Grammatik (Wiederholung: 6.2, 6.4, 8.3) | `b1-o2` | ✅ |
| O3 | Un paseo por la historia | Geschichte Spaniens und der Inka | keine neue Grammatik (Wiederholung: 6.2, 6.3, 7.3, 8.3, 5.17) | `b1-o3` | ✅ |

A2+: Unidad 1–9 mit Vokabeln, Themen-Baukasten und „Wort zu viel" (✅). Die Vokabeln der drei *¡Preparémonos!*-Teile
bekommen eigene Chips (P1–P3, grau).
B1: Unidad 0–6 und Opción 1–3 mit Vokabeln; Unidad 1–6 zusätzlich mit Themen-Baukasten und „Wort zu viel" (✅).
Die *¡Preparémonos!*-Teile von B1 haben keine eigenen Vokabeln. Opciones bringen keine neue Grammatik – der Grammatik-Tab
verweist dort auf passende Einheiten zum Wiederholen. Test final und Maturateil: keine eigenen Seiten – dafür Mix-Test über beliebige Unidades.

## 3. Grammatik-Einheiten

Jede Einheit einmal, mit Verweis auf die Unidades (A1 = Band 1, A2 = Band 2, B1 = Band 3).
Aufbau wie bisher: Auf einen Blick · Erklärung · 8–12 Beispiele · Übungen leicht/mittel/schwer · Mini-Test (10).
Nr. = interne Reihenfolge (Klasse.Nummer), bleibt für fertige Einheiten unverändert.

| Nr. | Einheit (Inhalt) | Bereich | GERS | Buch | ID | Status |
|---|---|---|---|---|---|---|
| 5.1 | Artikel & Nomen: Genus, Plural, *al/del* | GR | A1 | A1 U2, U3 | `articles-nouns` | ✅ |
| 5.2 | Presente – regelmäßige Verben, Subjektpronomen, *tú/usted* | ZM | A1 | A1 U1–3 | `present-regular` | ✅ |
| 5.3 | *ser*, *estar* & *hay* (inkl. Ortsangaben) | GR | A1 | A1 U1, U4, U7, U8 | `ser-estar-hay` | ✅ |
| 5.4 | Adjektive: Angleichung & Stellung (inkl. *buen, gran*) | GR | A1 | A1 U4, U7 · A2 U1 · B1 U2 | `adjectives` | ✅ |
| 5.5 | Presente – unregelmäßige Verben | ZM | A1 | A1 U3, U5, U6, U8 | `present-irregular` | ✅ |
| 5.6 | Presente – Stammwechsel (e→ie, o→ue, e→i, u→ue) | ZM | A1 | A1 U5, U6, U8, U9 | `present-stem-change` | ✅ |
| 5.7 | Reflexive Verben & Tagesablauf | GR | A1 | A1 U5 | `reflexive-verbs` | ✅ |
| 5.8 | *gustar* & Co. (*encantar, interesar, doler, parecer*) | GR | A1 | A1 U2, U3, U6 · A2 U6 | `gustar` | ✅ |
| 5.9 | Possessiv- & Demonstrativbegleiter | GR | A1 | A1 U1, U4 · A2 U1 | `possessives-demonstratives` | ✅ |
| 5.10 | Fragen & Verneinung (*qué/cuál*, *nunca*, *ni … ni*) | GR | A1 | A1 U1, U2, U4, U5, U9 · A2 U4 | `questions-negation` | ✅ |
| 5.11 | *ir a* + Infinitiv (+ *tener que, poder, querer* + Inf.) | ZM | A1 | A1 U5, U6, U8 | `ir-a-infinitive` | ✅ |
| 5.12 | *estar* + Gerundio | ZM | A1 | A1 U6 · A2 U8 | `estar-gerund` | ✅ |
| 5.13 | *ser* oder *estar*? | TF | A1 | A1 U7, U8 | `mistake-ser-estar` | ✅ |
| 5.14 | Genus- & Numerus-Angleichung | TF | A1 | A1 U4, U7 | `mistake-agreement` | ✅ |
| 5.15 | Land, Nationalität, Sprache | TF | A1 | A1 U1 · A2 U2 | `mistake-country-nationality` | ✅ |
| 5.16 | Akzente richtig setzen | TF | A1 | A1 U1 | `mistake-accents` | ✅ |
| 5.17 | Zahlen, Datum, Uhrzeit, Mengenangaben (*un kilo de …*) | GR | A1 | A1 U2, U4, U5, U8 | `numbers-dates` | ✅ |
| 5.18 | Präpositionen (*a, en, de, con, para* + Inf., Ortsangaben, *en* + Verkehrsmittel) | GR | A1/A2 | A1 U7, U8 · A2 U3 | `prepositions` | ✅ |
| 6.1 | Pretérito perfecto & Partizip | ZM | A2 | A2 U2, U3 | `present-perfect` | ✅ |
| 6.2 | Pretérito indefinido | ZM | A2 | A1 U9 · A2 U2, U3 · B1 U1 | `preterite` | ✅ |
| 6.3 | Pretérito imperfecto (inkl. *cuando*, höfliches *quería*) | ZM | A2 | A1 U9 · A2 U4 | `imperfect` | ✅ |
| 6.4 | Indefinido vs. Imperfecto vs. Perfecto (+ Entscheidungs-Checkliste) | ZM | A2/B1 | A2 U2, U5, U8 · B1 U1 | `past-tenses-contrast` | ✅ |
| 6.5 | Objektpronomen direkt & indirekt (*lo/la/le, se lo, conmigo/contigo*) | GR | A2 | A1 U4 · A2 U1 · B1 U1 | `object-pronouns` | ✅ |
| 6.6 | Komparativ & Superlativ (*más … que, tan … como, -ísimo*) | GR | A2 | A1 U7 | `comparison` | ✅ |
| 6.7 | Adverbien (*-mente, bien/bueno, muy/mucho*) | GR | A2 | A2 U8 | `adverbs` | ✅ |
| 6.8 | Indefinitbegleiter (*mucho, poco, otro, todo, demasiado, tanto, algo/nada*) | GR | A2 | A1 U8, U9 · A2 U9 | `indefinites` | ✅ |
| 6.9 | Imperativo bejaht (+ angehängte Pronomen) | ZM | A2 | A2 U1, U6 · B1 U3 | `imperative-affirmative` | ✅ |
| 6.10 | Personal-„a" (*conozco a …*) | TF | A2 | A1 U4 | `mistake-personal-a` | ✅ |
| 6.11 | Unregelmäßige Verbformen (Presente, Indefinido, Partizip) | TF | A2 | A2 U2, U3 | `mistake-irregular-forms` | ✅ |
| 6.12 | „seit", „vor", „während" (*desde (hace), hace, durante, mientras*) | TF | A2 | A2 U3, U8 | `mistake-time-expressions` | ✅ |
| 6.13 | Wortbildung: *-ito/-ita*, Herkunftsadjektive (*mexicano, porteño*) | GR | A2 | A2 U2 | `word-formation` | ✅ |
| 6.14 | *ir/venir*, *llevar/traer* | TF | A2 | A2 U5 | `mistake-ir-venir-llevar-traer` | ✅ |
| 7.1 | Futuro simple (+ *si* + Presente; Ausblick Futuro perfecto) | ZM | A2/B1 | A2 U9 · B1 U1, U5 | `future` | ✅ |
| 7.2 | Condicional (Höflichkeit, Wunsch, Rat, Vermutung) | ZM | B1 | A2 U7, U8 · B1 U3 | `conditional` | ✅ |
| 7.3 | Pretérito pluscuamperfecto | ZM | B1 | B1 U1 | `pluperfect` | ✅ |
| 7.4 | Presente de subjuntivo: Bildung + erste Auslöser | ZM | B1 | A2 U6 · B1 U2, U4 | `subjunctive-present` | ✅ |
| 7.5 | Subjuntivo vs. Indicativo (*creo que / no creo que, aunque*; + Checkliste) | ZM | B1 | B1 U4 | `subjunctive-vs-indicative` | ✅ |
| 7.6 | Imperativo verneint (+ Pronomen) | ZM | B1 | A2 U6 · B1 U3 | `imperative-negative` | ✅ |
| 7.7 | Verbalperiphrasen (*acabar de, soler, seguir/llevar* + Gerundio …) | ZM | A2/B1 | A2 U4, U6, U8 · B1 U3 | `verb-periphrases` | ✅ |
| 7.8 | *por* vs. *para* (+ Checkliste) | GR | A2/B1 | A2 U7 | `por-para` | ✅ |
| 7.9 | Relativpronomen (*que, donde, lo que, el que, quien*) | GR | B1 | A2 U2 | `relative-pronouns` | ✅ |
| 7.10 | Subjuntivo nach Wunsch, Hoffnung, Gefühl, Empfehlung, unpersönlichen Ausdrücken | ZM | B1 | A2 U7, U8 · B1 U4, U5 | `subjunctive-wishes-feelings` | ✅ |
| 7.11 | Subjuntivo in Nebensätzen (*cuando, mientras, hasta que* + Zukunft; Relativsatz) | ZM | B1 | A2 U9 · B1 U2, U4 | `subjunctive-clauses` | ✅ |
| 8.1 | Indirekte Rede (*dice que … / dijo que …*) | GR | B1 | B1 U1 | `reported-speech` | ✅ |
| 8.2 | „werden": *ponerse, volverse, hacerse, llegar a ser* | GR | B1 | B1 U5 | `become-verbs` | ✅ |
| 8.3 | Passiv, *pasiva refleja*, unpersönliches *se* | GR | B1 | B1 U5, U6 | `passive-impersonal` | ✅ |
| 8.4 | Imperfecto de subjuntivo + irreale Bedingungssätze | ZM | B1 | B1 U6 | `imperfect-subjunctive` | ✅ |

**Umfang:** 47 Einheiten (alle fertig).

## 4. Schreiben, Wortfelder, Übersichten

### Textsorten (SRDP)

| Nr. | Textsorte | Buch | Wörter | ID | Status |
|---|---|---|---|---|---|
| T1 | E-Mail (informell und formell) | A2+ ¡Prep! 2 | 125–175 | `email` | ✅ |
| T2 | Blogeintrag (eigener Beitrag und Kommentar) | A2+ ¡Prep! 1 | 130–170 | `blog-post` | ✅ |
| T3 | Artikel | A2+ ¡Prep! 3 | 150–200 | `article` | ✅ |
| T4 | Informe / Bericht (mit und ohne Statistik) | B1 ¡Prep! 1 | 180–220 | `report` | ✅ |
| T5 | Kommentar (Meinung zu einem Text/Thema) | B1 (Phase 4) | 180–220 | `comment` | ✅ |

Jede Textsorte: Aufbau (antippbare Teile → Redemittel), Mustertexte, Schreibtrainer mit Wortzahl und Checks.
Wortzahlen nach den ¡Preparémonos!-Seiten der Bücher; der Schreibtrainer zählt Kopf, Anrede und Gruß mit, daher etwas Spielraum.
T4 übernimmt Aufbau, Mustertexte und Checks aus der Vorlage; T5 kommt mit dem B1-Band (Phase 4).

### Wortfelder (eigene Themenlisten, Band-Umschalter „Wortfelder")

| Nr. | Wortfeld | GERS | ID | Status |
|---|---|---|---|---|
| W1 | Erste Kontakte: Begrüßung, Länder & Sprachen | A1 | `first-contacts` | ✅ |
| W2 | Familie, Aussehen & Charakter | A1 | `family-people` | ✅ |
| W3 | Zahlen, Datum & Uhrzeit | A1 | `numbers-time` | ✅ |
| W4 | Schule & Tagesablauf | A1 | `school-routine` | ✅ |
| W5 | Freizeit & Sport | A1 | `free-time-sports` | ✅ |
| W6 | Wohnen & Stadt | A1 | `home-town` | ✅ |
| W7 | Essen & Trinken | A1 | `food-drink` | ✅ |
| W8 | Reisen & Tourismus (inkl. Wetter) | A2 | `travel-tourism` | ✅ |

Die früher geplanten Wortfelder W6.2–W7.5 entfallen – die Buchvokabeln decken diese Themen ab.

### Übersichten

| Bereich | Inhalt |
|---|---|
| Verbtabelle & Konjugations-Trainer | 36 Verben (bisherige 23 + *viajar, conducir, valer, caer, seguir, preferir, pensar, volver, empezar, leer, escribir, llegar, buscar*) in allen Zeiten, Imperativ bejaht + verneint für *tú, usted, nosotros, vosotros, ustedes* |
| Zeitenübersicht | Zeitstrahl wie bisher, ergänzt um Futuro perfecto und Imperfecto de subjuntivo |
| Mix-Test | zufällige Aufgaben aus gewählten Unidades/Einheiten (10/20/30) |
| Vorlesen | 🔊 bei Vokabeln, Karteikarten, Beispielsätzen, Mustertexten (Browser-Sprachausgabe) |

## 5. Datenmodell (neu)

```ts
type BookId = 'a1a2' | 'a2p' | 'b1'                 // meta.ts: books (Titel, GERS, Klassen)

interface BookUnit {                                // src/content/book/<id>.ts, z. B. b1-u4.ts
  id: string                                        // 'b1-u4'
  book: BookId
  label: string                                     // 'Unidad 4' | '¡Ya sabemos mucho!' | 'Opción 1'
  order: number
  title: string                                     // '¡Cuidemos nuestro planeta!'
  color: string                                     // Unidad-Farbe wie im Buch
  themes: string[]                                  // Themen
  goals: string[]                                   // Kommunikationsziele → Selbsteinschätzung
  grammar: { label: string; units: string[] }[]     // Buch-Grammatik → Einheit-IDs
  culture?: string[]                                // Landeskunde
  words: BookWord[]                                 // Vocabulario cronológico, Buchreihenfolge
  topics?: { title: string; items: string[] }[]     // Themen-Baukasten fürs Schreiben
  extraWord?: { title: string; lines: [string, string][] }   // „Wort zu viel": [Zeile, überflüssiges Wort oder '']
}

interface BookWord {
  es: string                                        // wie im Buch: 'el/la silbador/-a', 'rural (adj.)'
  de: string
  part: 'L' | 'E' | 'P' | 'A'                       // Lektion · Ejercicios · ¡A profundizar! · ¡Acuérdate!
  passive?: true                                    // im Buch kursiv = passiver Wortschatz
  accept?: string[]                                 // weitere richtige Antworten im Tipp-Modus
}
```

- **TextType** bekommt zusätzlich: Wortzahl (`words: [min, max]`), Vorlage für den Schreibtrainer, mehrere Mustertexte
  (optional mit Grafik), Checks (Pflichtteile, Konnektoren, Subjuntivo-Auslöser).
- **Verben** (`verbs.ts`): Imperativ für 5 Personen bejaht + verneint statt nur *tú/vosotros*.
- **Fortschritt** (gleicher localStorage-Eintrag, Version bleibt): Vokabeln wie in der Vorlage `gewusst` / `unsicher` pro
  Wort (`<unidad>|<es>`), eigene Vokabeln, Schularbeit (Datum + Unidades), abgehakter Lernplan, Selbsteinschätzung,
  Entwürfe im Schreibtrainer. Übungs- und Testergebnisse bleiben unverändert.
- Unit, Exercise, Task, VocabField: **keine Änderung** (nur `grade: 8` für Band-3-Einheiten → Eintrag in `grades`).
- Tests prüfen zusätzlich: jede Unidad im Plan, Grammatik-Verweise zeigen auf geplante Einheiten, Wörter ohne Dubletten
  pro Unidad, Nomen mit Artikel, „Wort zu viel": Zeile ohne das überflüssige Wort bleibt sinnvoll (Wort kommt vor).

## 6. Seiten & Routen

| Route | Seite |
|---|---|
| `#/` | Lernbox (Tab Vokabeln) |
| `#/grammar`, `#/unit/:id`, `#/unit/:id/exercises`, `#/unit/:id/test` | Grammatik-Tab · Einheit · Übungen · Mini-Test |
| `#/grammar?u=<Unidad>&t=<Nummer>`, `#/grammar?v=units/themes/verbs` | ein Thema der Unidad (0 = erstes) · Bereich öffnen |
| `#/writing`, `#/writing/:id` | Schreiben · Textsorte |
| `#/plan` | Schularbeit, Lernplan, Selbsteinschätzung |
| `#/verbs/:verb`, `#/tenses`, `#/mistakes`, `#/mix`, `#/search`, `#/progress` | Mehr |

**Wird ersetzt und gelöscht:** `HomePage`, `GradePage`, `AreaPage`, `VocabIndexPage`, `FlashcardsPage`,
`TypingPage`, `VerbDrillPage`, `BoxBars` – ihre Funktionen stecken danach in den Lernbox-Tabs (Karteikarten, Tippen,
Konjugations-Trainer). Leitner-Fächer entfallen zugunsten von gewusst/unsicher wie in der Vorlage.

## 7. Reihenfolge

1. ✅ **Gerüst + B1 Unidad 1–3:** Lernbox-Design, Tabs, Band-/Unidad-Filter, alle Vokabel-Modi, Grammatik-Tab mit Trainer
   und Verbtabelle, Schreiben-Tab, Plan-Tab; Daten aus der Vorlage (607 Vokabeln, Report, Themen, „Wort zu viel").
2. ✅ **A1–A2 komplett:** Vokabeln Unidad 1–9 (1042 Wörter); Einheiten 5.17, 5.18, 6.5, 6.6, 6.8, 6.10.
3. ✅ **A2+ komplett:** Vokabeln Unidad 1–9 + *¡Preparémonos!* 1–3 (1323 Wörter); Einheiten 6.1, 6.3, 6.4, 6.7, 6.9, 6.11–6.14, 7.1, 7.2, 7.4, 7.6–7.11;
   Textsorten E-Mail (informell + formell), Blog, Artikel; Themen-Baukasten + „Wort zu viel" für Unidad 1–9.
4. **B1 komplett:** Vokabeln ¡Ya sabemos!, Unidad 4–6, Opción 1–3; Einheiten 7.3, 7.5, 8.1–8.4;
   Textsorte Kommentar; Themen-Baukasten + „Wort zu viel" für Unidad 4–6.

Je Unidad bzw. Einheit: Gegenlesen, `npm test` + `npm run build`, Commit, Häkchen hier. Push nur bei privatem Repo.

## 8. Vokabeln aus dem Buch – Vorgehen

- Quelle: *Vocabulario cronológico* im Anhang (A1–A2 ab S. 152, A2+ ab S. 170, B1 ab S. 157), Seitenbilder aus dem E-Book.
- Texterkennung (Tesseract, nur lokal) je Spalte Spanisch/Deutsch, kursive Zeilen → `passive`, Zwischenüberschriften →
  Teil (Lektion/Ejercicios/¡A profundizar!/¡Acuérdate!); danach **jede Seite gegen das Bild gegengelesen**
  (Akzente, Artikel, Endungen *-o/-a*). Beispielsätze werden nicht übernommen.
- B1 Unidad 1–3: aus der Vorlage übernommen und stichprobenartig gegen das Buch geprüft.
- A1–A2: Zwischenüberschrift „Comunicación" zählt als Lektion. Offensichtliche Druckfehler im Buch
  (z. B. *el albúm*, „Slovakei") werden korrigiert übernommen.
- A2+: S. 170–192, alle Seiten gegen das Bild gegengelesen. Korrigiert übernommen u. a.: *curiosa/-o* → *curioso/-a*,
  *representar* doppelt → ein Eintrag, *raramente* „seltsam" → „selten", *en cambio* „im Gegenteil" → „hingegen",
  *la carta de presentación* „Empfehlungsschreiben" → „Anschreiben", *el guión* → *el guion* (alte Form gilt auch),
  fehlende Endungen (*eterno/-a, fluido/-a, imprevisto/-a*), Groß-/Kleinschreibung und Tippfehler im Deutschen.
- B1 Unidad 0, 4–6, Opción 1–3: S. 157 und 168–181, alle Seiten gegen das Bild gegengelesen. Korrigiert übernommen u. a.:
  *el deshecho* „Zerfall" → *el desecho* „Abfall", *tehuano/-a* „texanisch" → „aus Tehuantepec (Mexiko)",
  *el/la emperador/-a* → *el emperador / la emperatriz*, *el/la testigo/-a* → *el/la testigo*,
  *el cartaginés* „karthagisch" → „der Karthager", *la insurreción* → *la insurrección*, *superheroina* → *superheroína*,
  *cierto/-a* „speziell" → „gewiss, bestimmt, wahr", falsche Wortarten (*(adj.)/(adv.)*), fehlende Bedeutungen
  (z. B. *la delincuencia* + „Kriminalität", *el montaje* + „Schnitt"). Regionalwörter: Land in der Übersetzung.

## 9. Antwortprüfung (unverändert)

Groß-/Kleinschreibung, Leerzeichen, Satzzeichen egal · Subjektpronomen optional · mehrere Lösungen · nur Akzent falsch →
„Fast – Akzent!" (zählt falsch) · Vokabeln: Klammerzusätze wie *(adj.)* optional, `el/la …` und `…o/-a` in beiden Formen.
