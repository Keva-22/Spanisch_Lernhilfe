// Schreibtrainer: Wörter zählen, Aufbau prüfen, Redemittel markieren.
import type { TextType, WritingCheck } from '../content/types.ts'

export const countWords = (text: string) => text.split(/\s+/).filter((w) => /[a-záéíóúñü0-9]/i.test(w)).length

export interface CheckResult {
  ok: boolean
  label: string
}

const headerLine = (fields: string[]) => new RegExp(`^(${fields.join('|')})\\w*\\s*:`, 'i')

function check(c: WritingCheck, text: string, t: TextType): CheckResult {
  const lower = text.toLowerCase()
  switch (c.type) {
    case 'words': {
      const [min, max] = t.words ?? [0, Infinity]
      const n = countWords(text)
      return { ok: n >= min && n <= max, label: `Länge ${min}–${max} Wörter` }
    }
    case 'header':
      return {
        ok: c.fields.every((f) => new RegExp(`${f}\\w*\\s*:`, 'i').test(text)),
        label: `Kopf mit ${c.fields.join(', ')}`,
      }
    case 'headings': {
      const header = headerLine(t.checks?.find((x) => x.type === 'header')?.fields ?? ['fecha', 'autor', 'asunto'])
      const n = text
        .split('\n')
        .map((l) => l.trim())
        .filter((l) => l && !header.test(l) && l.split(/\s+/).length <= 7 && !/[.:,;…!?]$/.test(l)).length
      return { ok: n >= c.min, label: `Mindestens ${c.min} Zwischenüberschriften (${n} gefunden)` }
    }
    case 'phrases': {
      const n = c.items.filter((p) => lower.includes(p.toLowerCase())).length
      return c.min === 1
        ? { ok: n >= 1, label: `${c.label} verwendet (${n})` }
        : { ok: n >= c.min, label: `Mindestens ${c.min} ${c.label} (${n}: ${c.items.slice(0, 3).join(', ')} …)` }
    }
    case 'percent': {
      let count = 0
      let bad = 0
      for (const m of text.matchAll(/(\(?)(\d+)\s?%/g)) {
        count++
        if (m[1] === '(') continue
        const before = text.slice(Math.max(0, (m.index ?? 0) - 5), m.index)
        if (!/(^|\s)(el|del|al|un)\s$/i.test(before)) bad++
      }
      return {
        ok: count === 0 || bad === 0,
        label: count ? 'Prozentangaben mit Artikel (el 35 %, del 35 %)' : 'Prozentangaben mit Artikel (falls Statistik)',
      }
    }
  }
}

export const runChecks = (t: TextType, text: string): CheckResult[] => (t.checks ?? []).map((c) => check(c, text, t))

/** Text in Stücke teilen, Redemittel markieren (längste zuerst) */
export function markPhrases(text: string, phrases: string[]): { text: string; mark: boolean }[] {
  if (!phrases.length) return [{ text, mark: false }]
  const sorted = [...phrases].sort((a, b) => b.length - a.length)
  const re = new RegExp(`(${sorted.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'g')
  return text
    .split(re)
    .filter(Boolean)
    .map((part) => ({ text: part, mark: sorted.includes(part) }))
}

/** Wort ohne Satzzeichen, zum Vergleich mit der Lösung („Wort zu viel") */
export const bareWord = (w: string) => w.replace(/[.,;:¿?¡!"„“”]/g, '')

/** „Wort zu viel": Index des überflüssigen Worts je Zeile (-1 = Zeile korrekt) */
export const extraWordSolution = (lines: [string, string][]) =>
  lines.map(([text, extra]) => (extra === '' ? -1 : text.split(' ').findIndex((w) => bareWord(w) === extra)))
