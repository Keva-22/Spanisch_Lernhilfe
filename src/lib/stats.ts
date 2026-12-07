import type { Unit } from '../content/types.ts'
import type { ProgressData } from './progress.ts'
import type { VocabItem } from './vocab.ts'

/** Anteil erledigter Übungen einer Einheit (0–1) */
export function unitDone(unit: Unit, progress: ProgressData) {
  if (unit.exercises.length === 0) return 0
  return unit.exercises.filter((e) => progress.exercises[e.id]).length / unit.exercises.length
}

/** gewusste Wörter einer Auswahl */
export const knownCount = (items: VocabItem[], progress: ProgressData) =>
  items.filter((w) => progress.words[w.key] === 2).length
