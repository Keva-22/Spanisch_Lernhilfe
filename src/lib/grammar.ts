// Grammatik-Tab: Namen und Links der Buchthemen, Verweise auf Einheiten in den Erklärungen.
import { unitNumber, units } from '../content/index.ts'
import type { BookUnit, Unit } from '../content/types.ts'
import { capitalize } from './tasks.ts'

/** „Wiederholung: bejahter Imperativ“ → Art „Wiederholung“, Name „Bejahter Imperativ“ (Spanisch beginnt mit * und bleibt) */
export function splitTopic(label: string): { kind?: string; name: string } {
  const m = label.match(/^(Wiederholung|Zusatz)(?: \([^)]*\))?:? (.+)$/)
  return m ? { kind: m[1], name: capitalize(m[2]) } : { name: capitalize(label) }
}

/** Link zu einem Thema der Unidad */
export const topicLink = (bu: BookUnit, index: number) => `/grammar?u=${bu.id}&t=${index}`

/** Thema aus einem Link: Nummer in der Unidad oder Einheit-ID (ältere Links). −1 = gibt es nicht */
export function topicIndex(bu: BookUnit, t: string): number {
  const index = /^\d+$/.test(t) ? Number(t) : bu.grammar.findIndex((g) => g.units.includes(t))
  return bu.grammar[index] ? index : -1
}

/** Verweise im Text finden: „Einheit 7.4“, „(→ 8.1)“. Zahlen ohne passende Einheit („8.30 Uhr“) bleiben Text. */
export function splitRefs(text: string): { text: string; unit?: Unit }[] {
  return text
    .split(/((?:Einheit )?\b[5-8]\.\d{1,2}\b)/)
    .map((piece, i) => ({
      text: piece,
      unit: i % 2 ? units.find((u) => unitNumber(u) === piece.replace('Einheit ', '')) : undefined,
    }))
}
