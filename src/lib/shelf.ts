// Was im aktuellen Regal (Band oder Wortfelder) zur Auswahl steht.
import { getBookUnit, unitsOfBook, vocabFields } from '../content/index.ts'
import type { BookUnit } from '../content/types.ts'
import type { ChipOption } from '../components/UnitChips.tsx'
import { getSettings, selectUnit, setSettings, type Shelf, type VocabMode } from './settings.ts'
import { FIELD_COLOR, itemsOfBookUnit, itemsOfField, ownItems, type VocabItem } from './vocab.ts'
import type { OwnWord } from './progress.ts'

export const shelfUnits = (shelf: Shelf): BookUnit[] => (shelf === 'fields' ? [] : unitsOfBook(shelf))

/** Chips „Alle · U1 · U2 … · Eigene" (+ „Schularbeit", wenn Unidades eingetragen sind) */
export function unitOptions(shelf: Shelf, withOwn = true, exam: string[] = []): ChipOption[] {
  const units: ChipOption[] =
    shelf === 'fields'
      ? // „Familie, Aussehen & Charakter“ → Reiter „Familie“
        vocabFields.map((f) => ({ id: f.id, label: f.title, short: f.title.split(/,| & /)[0], color: FIELD_COLOR }))
      : unitsOfBook(shelf).map((u) => ({ id: u.id, label: u.label, short: u.short, color: u.color }))
  return [
    { id: 'all', label: 'Alle' },
    ...(exam.some((id) => getBookUnit(id)) ? [{ id: 'exam', label: 'Schularbeit', short: 'SA', color: EXAM_COLOR }] : []),
    ...units,
    ...(withOwn ? [{ id: 'own', label: 'Eigene', color: FIELD_COLOR }] : []),
  ]
}

/** alle Lernkarten des Regals (ohne eigene) */
export function shelfItems(shelf: Shelf): VocabItem[] {
  return shelf === 'fields' ? vocabFields.flatMap(itemsOfField) : unitsOfBook(shelf).flatMap(itemsOfBookUnit)
}

/** Farbe des Chips „Schularbeit" */
export const EXAM_COLOR = '#c4493f'

/** Karten der Auswahl; „Alle" enthält auch die eigenen Wörter, „Schularbeit" alle Unidades der Schularbeit */
export function selectedItems(shelf: Shelf, unit: string, own: OwnWord[], exam: string[] = []): VocabItem[] {
  if (unit === 'own') return ownItems(own)
  if (unit === 'exam') return exam.flatMap((id) => getBookUnit(id) ?? []).flatMap(itemsOfBookUnit)
  const all = shelfItems(shelf)
  if (unit === 'all') return [...all, ...ownItems(own)]
  return all.filter((w) => w.unit === unit)
}

/** Regal einer Unidad- oder Wortfeld-ID */
export function shelfOf(id: string): Shelf | undefined {
  const u = getBookUnit(id)
  if (u) return u.book
  return vocabFields.some((f) => f.id === id) ? 'fields' : undefined
}

/**
 * Link-Parameter übernehmen: „?u=<Unidad-ID>" (auch „all", „own", „exam"), „&s=<Regal>", „&m=<Modus>".
 * true = etwas übernommen (Parameter danach aus der Adresse entfernen).
 */
export function applyUnitParam(params: URLSearchParams): boolean {
  const u = params.get('u')
  const m = params.get('m') as VocabMode | null
  if (!u && !m) return false
  if (m && ['card', 'mc', 'type', 'list'].includes(m)) setSettings({ mode: m })
  if (u) {
    const s = params.get('s') as Shelf | null
    const shelf = s ?? (['all', 'own', 'exam'].includes(u) ? getSettings().shelf : shelfOf(u))
    if (shelf) selectUnit(shelf, u)
  }
  return true
}
