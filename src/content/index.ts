// Sammelt alle Inhalte automatisch ein: neue Datei = neuer Inhalt, keine Registrierung nötig.
import { themes } from './themes.ts'
import type { Area, BookId, BookUnit, Grade, TextType, Unit, VocabField } from './types.ts'

const byGradeAndOrder = (a: { grade: Grade; order: number }, b: { grade: Grade; order: number }) =>
  a.grade - b.grade || a.order - b.order

export const units: Unit[] = Object.values(
  import.meta.glob<Unit>('./units/*.ts', { eager: true, import: 'default' }),
).sort(byGradeAndOrder)

export const vocabFields: VocabField[] = Object.values(
  import.meta.glob<VocabField>('./vocab/*.ts', { eager: true, import: 'default' }),
).sort(byGradeAndOrder)

export const textTypes: TextType[] = Object.values(
  import.meta.glob<TextType>('./text-types/*.ts', { eager: true, import: 'default' }),
).sort(byGradeAndOrder)

const bookOrder: BookId[] = ['a1a2', 'a2p', 'b1']

export const bookUnits: BookUnit[] = Object.values(
  import.meta.glob<BookUnit>('./book/*.ts', { eager: true, import: 'default' }),
).sort((a, b) => bookOrder.indexOf(a.book) - bookOrder.indexOf(b.book) || a.order - b.order)

export const getUnit = (id: string) => units.find((u) => u.id === id)
export const getBookUnit = (id: string) => bookUnits.find((u) => u.id === id)
export const unitsOfBook = (book: BookId) => bookUnits.filter((u) => u.book === book)
export const getVocabField = (id: string) => vocabFields.find((f) => f.id === id)
export const getTextType = (id: string) => textTypes.find((t) => t.id === id)

export const unitsOfGrade = (grade: Grade) => units.filter((u) => u.grade === grade)
export const unitsOfArea = (area: Area) => units.filter((u) => u.area === area)
export const vocabOfGrade = (grade: Grade) => vocabFields.filter((f) => f.grade === grade)

/** Nummer wie in docs/PLAN.md, z. B. „6.2" */
export const unitNumber = (u: Unit) => `${u.grade}.${u.order}`

/** Unidades, in denen eine Grammatik-Einheit vorkommt */
export const bookUnitsOfUnit = (unitId: string) =>
  bookUnits.filter((b) => b.grammar.some((g) => g.units.includes(unitId)))

/** Grammatik-Thema einer Einheit (Farbe und Name, siehe themes.ts) */
export const themeOfUnit = (unitId: string) => themes.find((t) => t.units.includes(unitId))
