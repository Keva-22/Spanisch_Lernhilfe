// Vokabeln: einheitliche Lernkarten aus Buch-Unidades, Wortfeldern und eigenen Wörtern; Antwortvarianten.
import type { BookUnit, VocabField, WordPart } from '../content/types.ts'
import { partLabels } from '../content/meta.ts'
import { checkAnswer, normalize, stripAccents } from './answer.ts'
import { wordKey, type OwnWord } from './progress.ts'
import { shuffle } from './random.ts'

export interface VocabItem {
  /** Schlüssel für den Fortschritt */
  key: string
  /** Unidad-ID, Wortfeld-ID oder „own" */
  unit: string
  /** Reiter auf der Karteikarte, z. B. „Unidad 1 · Lektion" */
  label: string
  color: string
  es: string
  de: string
  part?: WordPart
  passive?: boolean
  accept?: string[]
}

/** Farbe für Wortfelder und eigene Wörter */
export const FIELD_COLOR = '#2f6f8f'

export const itemsOfBookUnit = (u: BookUnit): VocabItem[] =>
  u.words.map((w) => ({
    key: wordKey(u.id, w.es),
    unit: u.id,
    label: `${u.label} · ${partLabels[w.part]}`,
    color: u.color,
    es: w.es,
    de: w.de,
    part: w.part,
    passive: w.passive,
    accept: w.accept,
  }))

export const itemsOfField = (f: VocabField): VocabItem[] =>
  f.words.map((w) => ({
    key: wordKey(f.id, w.es),
    unit: f.id,
    label: f.title,
    color: FIELD_COLOR,
    es: w.es,
    de: w.de,
    accept: w.accept,
  }))

export const ownItems = (own: OwnWord[]): VocabItem[] =>
  own.map((w) => ({ key: `own|${w.id}`, unit: 'own', label: 'Eigene', color: FIELD_COLOR, es: w.es, de: w.de }))

const UNACCENT: Record<string, string> = { á: 'a', é: 'e', í: 'i', ó: 'o', ú: 'u' }
const masc = (s: string) => s.replace(/\/-\p{L}+/gu, '')
/** barato/-a → barata · cliente/-a → clienta · juguetón/-a → juguetona · alcalde/-sa → alcaldesa */
const fem = (s: string) =>
  s
    .replace(/(\S+?)os\/-as\b/g, '$1as')
    .replace(/(\S+?)[oe]\/-a\b/g, '$1a')
    .replace(/(\S+?)\/-(\p{L}+)/gu, (_, w: string, end: string) => w.replace(/[áéíóú](?=[ns]$)/, (v) => UNACCENT[v]) + end)

/**
 * Richtige spanische Antworten: Buchform und Kurzformen.
 * „el/la dueño/-a" → el dueño, la dueña · „rural (adj.)" → rural · „compartido/-a" → compartido, compartida ·
 * „la familia compuesta/reconstituida" → beide Varianten · „A / B" → A, B ·
 * „invitar a alg." → invitar a alguien, invitar
 */
export function vocabAnswers(es: string, accept: string[] = []): string[] {
  const out = new Set<string>([es, ...accept])
  for (const form of [es, ...accept]) addVariants(form, out)
  return [...out].filter((x) => normalize(x))
}

/** Kurzformen einer Buchangabe (auch einer `accept`-Variante wie „bonito/-a") in `out` sammeln */
function addVariants(es: string, out: Set<string>) {
  const cleaned = es
    .replace(/\((adj|adv|conj|coloq|irr|LA|f|m|pl)\.?\)/g, '')
    .replace(/\([^)]*→[^)]*\)/g, '')
    .replace(/\.\.\.|…/g, ' ')
    .trim()
  const bases = /\balg\./.test(cleaned)
    ? [cleaned, cleaned.replace(/\balg\./g, 'alguien'), cleaned.replace(/\s*\b(a )?alg\./g, '')]
    : [cleaned]
  for (const alternative of bases.flatMap((c) => c.split(/\s\/\s/))) {
    const a = alternative.trim()
    for (let b of [a.replace(/\(([^)]*)\)/g, '$1'), a.replace(/\([^)]*\)/g, '')]) {
      b = b.replace(/\s+/g, ' ').trim()
      if (!b) continue
      out.add(b)
      const both = b.match(/^el\/la (.*)$/)
      if (both) {
        out.add(`el ${masc(both[1])}`)
        out.add(`la ${fem(both[1])}`)
      }
      if (/\/-/.test(b)) {
        out.add(masc(b))
        out.add(fem(b))
      }
      if (!both && /[^\s/-]\/[^\s/-]/.test(b)) {
        out.add(b.replace(/(\S+)\/(\S+)/g, '$1'))
        out.add(b.replace(/(\S+)\/(\S+)/g, '$2'))
      }
    }
  }
}

/**
 * Richtige deutsche Antworten: ganze Angabe oder einzelne Bedeutungen, ohne Artikel/„jmd."/„sich" ·
 * „der/die Lehrer/-in" → der Lehrer, die Lehrerin (auch ohne Artikel) · „der/die Kunde/in" → der Kunde, die Kundin
 */
const femDe = (w: string) => (w.endsWith('e') ? w.slice(0, -1) : w) + 'in'

export function germanAnswers(de: string): string[] {
  const base = de.replace(/\b(hier|auch):\s*/g, '')
  const noParens = base
    .replace(/\([^)]*\)/g, ' ')
    .replace(/(^|\s)(der|die|das)\/(der|die|das)\s+(\p{Lu}\p{L}*)\/-?in\b/gu, (_, s, a, b, w) => `${s}${a} ${w} / ${b} ${femDe(w)}`)
    .replace(/(^|\s)(der|die|das)\/(der|die|das)\s+(\p{L}+)/gu, '$1$2 $4 / $3 $4')
    .replace(/(\p{Lu}\p{L}*)\/-?in\b/gu, (_, w) => `${w} / ${femDe(w)}`)
  const out = new Set<string>([base, noParens])
  noParens.split(/[,;/]| oder /).forEach((p) => out.add(p))
  ;[...out].forEach((p) => out.add(p.trim().replace(/^(der|die|das|ein|eine|jmd\.|jem\.|sich|etw\.)\s+/i, '')))
  const stop = new Set(['der', 'die', 'das', 'ein', 'eine', 'in', 'sich', 'jem', 'jmd', 'etw', 'es'])
  return [...out].map((x) => x.trim()).filter((v) => normalize(v).length > 1 && !stop.has(normalize(v)))
}

const ARTICLE = /^(el|la|los|las|un|una)(\/(el|la))?\s+/

/** Antworten ohne Artikel – für den Hinweis „Artikel fehlt" */
export const withoutArticle = (answers: string[]) => answers.map((a) => normalize(a).replace(ARTICLE, ''))

export type VocabResult = 'correct' | 'accent' | 'article' | 'wrong'

/** Tipp-Modus prüfen; dir = Richtung der Frage ('es' = Spanisch gezeigt, Deutsch eintippen) */
export function checkVocab(input: string, item: VocabItem, dir: 'es' | 'de', same: VocabItem[] = [item]): VocabResult {
  const answers = same.flatMap((w) => (dir === 'es' ? germanAnswers(w.de) : vocabAnswers(w.es, w.accept)))
  const result = checkAnswer(input, answers)
  if (result !== 'wrong') return result
  if (dir === 'de') {
    const typed = normalize(input).replace(ARTICLE, '')
    const bare = withoutArticle(answers)
    if (bare.includes(typed) || bare.map(stripAccents).includes(stripAccents(typed))) return 'article'
  }
  return 'wrong'
}

/** Text für die Sprachausgabe: „el/la dueño/-a" → „el dueño, la dueña" */
export function speakable(es: string): string {
  const forms = vocabAnswers(es).filter((x) => x !== es && !x.includes('/'))
  if (forms.length === 0) return es.replace(/\((adj|adv)\.\)/g, '')
  return forms.slice(0, 2).join(', ')
}

/** Kartenstapel wie in der Vorlage: unsichere Wörter zuerst, dann der Rest, jeweils gemischt */
export function buildDeck(items: VocabItem[], known: Record<string, 1 | 2>, onlyOpen: boolean): VocabItem[] {
  const pool = items.filter((w) => !onlyOpen || known[w.key] !== 2)
  const unsure = pool.filter((w) => known[w.key] === 1)
  const rest = pool.filter((w) => known[w.key] !== 1)
  return [...shuffle(unsure), ...shuffle(rest)]
}

/** drei Ablenker für das Quiz: andere Bedeutung, möglichst aus derselben Unidad */
export function quizOptions(current: VocabItem, pool: VocabItem[], dir: 'es' | 'de'): VocabItem[] {
  const back = (w: VocabItem) => normalize(dir === 'es' ? w.de : w.es)
  const front = (w: VocabItem) => normalize(dir === 'es' ? w.es : w.de)
  const others = shuffle(
    pool.filter(
      (w) =>
        w.key !== current.key &&
        back(w) !== back(current) &&
        front(w) !== front(current) &&
        (w.unit === current.unit || pool.length < 30),
    ),
  )
  const seen = new Set([back(current)])
  const options = [current]
  for (const w of others) {
    if (seen.has(back(w))) continue
    seen.add(back(w))
    options.push(w)
    if (options.length === 4) break
  }
  return shuffle(options)
}
