import { bookUnits, textTypes, units, vocabFields } from '../content/index.ts'
import { getBook } from '../content/meta.ts'
import type { TextType, Unit } from '../content/types.ts'
import { stripAccents } from './answer.ts'

const fold = (text: string) => stripAccents(text.toLowerCase())

export interface WordHit {
  es: string
  de: string
  /** Unidad- oder Wortfeld-ID (für den Link) */
  unit: string
  /** „B1 · Unidad 2" oder Wortfeld-Titel */
  where: string
}

export interface SearchResults {
  units: Unit[]
  words: WordHit[]
  textTypes: TextType[]
}

const MAX_WORDS = 40

/** Suche über Einheiten, Vokabeln (Bücher + Wortfelder) und Textsorten – ohne Rücksicht auf Akzente */
export function search(query: string): SearchResults {
  const q = fold(query.trim())
  if (q.length < 2) return { units: [], words: [], textTypes: [] }
  const words: WordHit[] = [
    ...bookUnits.flatMap((u) =>
      u.words.map((w) => ({ es: w.es, de: w.de, unit: u.id, where: `${getBook(u.book)?.short} · ${u.label}` })),
    ),
    ...vocabFields.flatMap((f) => f.words.map((w) => ({ es: w.es, de: w.de, unit: f.id, where: f.title }))),
  ]
  const hits = words.filter((w) => fold(w.es).includes(q) || fold(w.de).includes(q))
  // Treffer am Wortanfang zuerst
  const starts = (w: WordHit) =>
    [w.es, w.de].some((x) => fold(x).replace(/^(el|la|los|las|der|die|das)\s+/, '').startsWith(q)) ? 0 : 1
  return {
    units: units.filter((u) => fold([u.title, u.subtitle, ...(u.keywords ?? [])].join(' ')).includes(q)),
    words: hits.sort((a, b) => starts(a) - starts(b)).slice(0, MAX_WORDS),
    textTypes: textTypes.filter((t) => fold(`${t.title} ${t.description}`).includes(q)),
  }
}
