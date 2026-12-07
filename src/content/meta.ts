import type { Area, BookId, Grade, Level, PartOfSpeech, WordPart } from './types.ts'

export interface GradeInfo {
  grade: Grade
  title: string
  cefr: string
  topics: string
}

/** Klassen (interne Reihenfolge der Grammatik-Einheiten; die Seite ist nach Band und Unidad aufgebaut) */
export const grades: GradeInfo[] = [
  { grade: 5, title: '5. Klasse', cefr: 'A1', topics: 'Presente, ser/estar/hay, gustar, ir a + Infinitiv' },
  { grade: 6, title: '6. Klasse', cefr: 'A2', topics: 'Vergangenheitszeiten, Objektpronomen, Imperativ' },
  { grade: 7, title: '7. Klasse', cefr: 'A2+/B1', topics: 'Futuro, Condicional, Subjuntivo, por/para' },
  { grade: 8, title: '8. Klasse', cefr: 'B1', topics: 'indirekte Rede, Passiv, Imperfecto de subjuntivo' },
]

export const getGrade = (grade: number) => grades.find((g) => g.grade === grade)

export interface AreaInfo {
  id: Area
  title: string
  short: string
  description: string
}

export const areas: AreaInfo[] = [
  { id: 'tenses', title: 'Zeiten & Modi', short: 'ZM', description: 'Presente, Vergangenheit, Zukunft, Subjuntivo, Imperativ' },
  { id: 'grammar', title: 'Weitere Grammatik', short: 'GR', description: 'Artikel, Adjektive, Pronomen, Vergleiche, por/para …' },
  { id: 'mistakes', title: 'Typische Fehler', short: 'TF', description: 'Was Deutschsprachige oft falsch machen – mit Übungen' },
]

export const getArea = (id: string) => areas.find((a) => a.id === id)

export const levels: { id: Level; title: string }[] = [
  { id: 'easy', title: 'Leicht' },
  { id: 'medium', title: 'Mittel' },
  { id: 'hard', title: 'Schwer' },
]

export const posLabels: Record<PartOfSpeech, string> = {
  noun: 'Nomen',
  verb: 'Verb',
  adj: 'Adjektiv',
  adv: 'Adverb',
  phrase: 'Wendung',
  other: 'Sonstiges',
}

export interface BookInfo {
  id: BookId
  /** „Nuevas Perspectivas B1" */
  title: string
  /** für den Umschalter: „B1" */
  short: string
  cefr: string
  classes: string
  /** Seiten des Vocabulario cronológico */
  vocabPages: string
}

/** Die drei Bände von Nuevas Perspectivas Austria (VERITAS) */
export const books: BookInfo[] = [
  { id: 'a1a2', title: 'Nuevas Perspectivas A1–A2', short: 'A1–A2', cefr: 'A1–A2', classes: '5.–6. Klasse', vocabPages: 'ab S. 152' },
  { id: 'a2p', title: 'Nuevas Perspectivas A2+', short: 'A2+', cefr: 'A2+', classes: '6.–7. Klasse', vocabPages: 'ab S. 170' },
  { id: 'b1', title: 'Nuevas Perspectivas B1', short: 'B1', cefr: 'B1', classes: '7.–8. Klasse', vocabPages: 'ab S. 157' },
]

export const getBook = (id: string) => books.find((b) => b.id === id)

export const partLabels: Record<WordPart, string> = {
  L: 'Lektion',
  E: 'Ejercicios',
  P: '¡A profundizar!',
  A: '¡Acuérdate!',
}
