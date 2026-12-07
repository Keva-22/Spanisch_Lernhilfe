// Datenmodell für alle Inhalte. Neue Inhalte = neue Datei in units/, vocab/, text-types/ oder book/.

/** Klasse (5, 6, 7 – für Klasse 8 reichen neue Daten + ein Eintrag in meta.ts) */
export type Grade = number

/** Bereich einer Einheit: Zeiten & Modi | Weitere Grammatik | Typische Fehler */
export type Area = 'tenses' | 'grammar' | 'mistakes'

/** GERS-Niveau */
export type Cefr = 'A1' | 'A2' | 'A2/B1' | 'B1' | 'B1/B2'

/** Schwierigkeitsstufe einer Übung */
export type Level = 'easy' | 'medium' | 'hard'

/**
 * Erklärungsblock. In Texten erlaubt: **fett**, *kursiv* (spanische Wörter), ~~falsch~~ (durchgestrichen).
 */
export type Block =
  | { type: 'text'; text: string }
  | { type: 'table'; head: string[]; rows: string[][]; caption?: string }
  | { type: 'list'; items: string[] }
  | { type: 'checklist'; items: string[] } // Entscheidungs-Checkliste (Vergleichs-Einheiten)
  | { type: 'tip'; text: string } // Merkhilfe
  | { type: 'warning'; text: string } // typischer Fehler

export interface Section {
  title: string
  blocks: Block[]
}

export interface Example {
  es: string
  de: string
}

interface TaskBase {
  /** Kurze Begründung, wird nach dem Prüfen immer angezeigt (z. B. „ayer → abgeschlossen → indefinido") */
  reason: string
  /** Punkte im Test (Standard 1) */
  points?: number
  /** Eigene Arbeitsanweisung – nötig im Mini-Test, wenn die Standard-Anweisung nicht eindeutig ist */
  instruction?: string
}

/** Lückentext: genau eine Lücke „___", Hinweis (Infinitiv, Person) steht nach der Lücke */
export interface GapTask extends TaskBase {
  type: 'gap'
  text: string
  hint?: string
  answers: string[]
}

/** Multiple Choice: answer muss unter options vorkommen; „___" im prompt wird als Lücke gezeigt */
export interface ChoiceTask extends TaskBase {
  type: 'choice'
  prompt: string
  options: string[]
  answer: string
}

/** Konjugationstabelle: forms = yo, tú, él, nosotros, vosotros, ellos; given = vorausgefüllte Zeilen */
export interface TableTask extends TaskBase {
  type: 'table'
  verb: string
  tense: string
  forms: string[]
  given?: number[]
}

/** Zuordnen: linke und rechte Seiten jeweils eindeutig */
export interface MatchTask extends TaskBase {
  type: 'match'
  pairs: [string, string][]
}

/** Satzbau: words in richtiger Reihenfolge; answers = weitere richtige Reihenfolgen (ganzer Satz) */
export interface OrderTask extends TaskBase {
  type: 'order'
  words: string[]
  answers?: string[]
  de?: string
}

/** Fehler finden & korrigieren: wrong enthält genau einen Fehler */
export interface FixTask extends TaskBase {
  type: 'fix'
  wrong: string
  answers: string[]
}

/** Übersetzen DE → ES; free = freie Übersetzung mit Musterlösung (answers[0]) + Selbstbewertung */
export interface TranslateTask extends TaskBase {
  type: 'translate'
  de: string
  answers: string[]
  free?: boolean
}

export type Task = GapTask | ChoiceTask | TableTask | MatchTask | OrderTask | FixTask | TranslateTask
export type TaskType = Task['type']

export interface Exercise {
  id: string
  level: Level
  instruction: string
  tasks: Task[]
}

export interface Unit {
  id: string
  title: string
  subtitle: string
  grade: Grade
  area: Area
  cefr: Cefr
  /** Reihenfolge innerhalb der Klasse (= Nr. in docs/PLAN.md) */
  order: number
  /** IDs der Einheiten, die man vorher können sollte */
  prerequisites: string[]
  /** zusätzliche Suchbegriffe */
  keywords?: string[]
  /** „Auf einen Blick" (druckbar) */
  summary: Block[]
  explanation: Section[]
  examples: Example[]
  exercises: Exercise[]
  /** Mini-Test (10 Aufgaben) – bei Typische-Fehler-Einheiten optional */
  test?: Task[]
}

export type PartOfSpeech = 'noun' | 'verb' | 'adj' | 'adv' | 'phrase' | 'other'

export interface Word {
  /** Nomen mit Artikel („el billete"), Adjektive mit Femininum („barato/-a") */
  es: string
  de: string
  pos: PartOfSpeech
  /** Beispielsatz bei mehrdeutigen Wörtern */
  example?: Example
  /** weitere richtige Antworten im Tipp-Modus */
  accept?: string[]
}

export interface VocabField {
  id: string
  title: string
  grade: Grade
  cefr: Cefr
  order: number
  words: Word[]
}

/** Teil einer Textsorte (antippbar im Schreiben-Tab) */
export interface TextPart {
  part: string
  /** worum es in diesem Teil geht, kurz */
  goal?: string
  tip: string
  phrases: Example[]
}

/** Mustertext; Absätze als [Zwischenüberschrift, Text] (Überschrift darf leer sein) */
export interface ModelText {
  title: string
  /** Unidad-ID, zu der der Text passt (Farbe, Filter) */
  unit?: string
  task: string
  points?: string[]
  /** Balkengrafik (Übungsdaten): [Beschriftung, Prozent, hervorheben?] */
  chart?: { title: string; caption: string; rows: [string, number, boolean?][] }
  head?: string[]
  body: [string, string][]
  /** Grammatik im Text, kurz */
  grammar?: string
}

/** automatischer Check im Schreibtrainer */
export type WritingCheck =
  | { type: 'words' } // Wortzahl im Zielbereich
  | { type: 'header'; fields: string[] } // Kopfzeilen wie „Fecha:“, „Asunto:“
  | { type: 'headings'; min: number } // Zwischenüberschriften
  | { type: 'phrases'; label: string; min: number; items: string[] } // z. B. Konnektoren
  | { type: 'percent' } // Prozentangaben mit Artikel (el 35 %)

/** Textsorte: Aufbau mit Redemitteln, Mustertexte, Schreibtrainer */
export interface TextType {
  id: string
  title: string
  grade: Grade
  cefr: Cefr
  order: number
  /** Wofür, typische Aufgabe, Umfang */
  description: string
  /** Aufbau: Teil, Tipp, Redemittel */
  structure: TextPart[]
  /** zweite Variante des Aufbaus, z. B. Informe ohne Statistik */
  variant?: { label: string; mainLabel: string; structure: TextPart[] }
  /** weitere Redemittel (z. B. Konnektoren) */
  phrases: { title: string; items: Example[] }[]
  /** Mustertext mit Übersetzung */
  model?: { task: string; text: string; de: string }
  /** weitere Mustertexte (Schreiben-Tab) */
  models?: ModelText[]
  /** Redemittel, die in Mustertexten markiert werden */
  highlight?: string[]
  checklist: string[]
  /** Ziel-Wortzahl im Schreibtrainer */
  words?: [number, number]
  /** Vorlage zum Einfügen im Schreibtrainer */
  template?: string
  checks?: WritingCheck[]
}

/** Band von Nuevas Perspectivas Austria */
export type BookId = 'a1a2' | 'a2p' | 'b1'

/** Teil der Vokabelliste: Lektion · Ejercicios · ¡A profundizar! · ¡Acuérdate! */
export type WordPart = 'L' | 'E' | 'P' | 'A'

/** Wort aus dem Vocabulario cronológico (ohne Beispielsatz) */
export interface BookWord {
  /** wie im Buch: „el/la silbador/-a", „rural (adj.)" */
  es: string
  de: string
  part: WordPart
  /** im Buch kursiv = passiver Wortschatz */
  passive?: true
  /** weitere richtige Antworten im Tipp-Modus */
  accept?: string[]
}

/** Karte im Themen-Baukasten (Inline-Formatierung erlaubt) */
export interface TopicCard {
  title: string
  items?: string[]
  /** Vor- und Nachteile */
  proCon?: { pro: string[]; con: string[] }
  table?: { head: string[]; rows: string[][] }
}

/** „Wort zu viel": Zeile und überflüssiges Wort ('' = Zeile ist korrekt) */
export type ExtraWordLine = [string, string]

/** Unidad eines Bandes: Inhaltsverzeichnis, Vokabeln, Themen, „Wort zu viel" */
export interface BookUnit {
  id: string
  book: BookId
  /** „Unidad 4", „¡Ya sabemos mucho!", „Opción 1" */
  label: string
  /** kurz für Chips: „U4", „0", „O1" */
  short: string
  order: number
  title: string
  /** Unidad-Farbe wie im Buch */
  color: string
  themes: string[]
  /** Kommunikationsziele → Selbsteinschätzung */
  goals: string[]
  /** Grammatik laut Buch → Einheit-IDs */
  grammar: { label: string; units: string[] }[]
  culture?: string[]
  /** Seiten im Vocabulario cronológico */
  pages?: string
  words: BookWord[]
  /** Themen-Baukasten zum Schreiben und Sprechen */
  topics?: TopicCard[]
  extraWord?: { title: string; lines: ExtraWordLine[] }
}
