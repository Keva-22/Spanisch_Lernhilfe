// Lernplan bis zur Schularbeit und Selbsteinschätzung – erzeugt aus den gewählten Unidades.
import { getBookUnit, getUnit } from '../content/index.ts'
import { getBook } from '../content/meta.ts'
import type { BookUnit } from '../content/types.ts'

export interface PlanItem {
  text: string
  /** Link innerhalb der Seite */
  to?: string
}

export interface PlanDay {
  date: string
  label: string
  items: PlanItem[]
}

const WEEKDAYS = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa']
const pad = (n: number) => String(n).padStart(2, '0')

export const isoDate = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`

export function parseDate(s: string): Date {
  const [y, m, d] = s.split('-').map(Number)
  return new Date(y, m - 1, d)
}

const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate())

/** Tage von heute bis zum Datum (0 = heute, negativ = vorbei) */
export const daysUntil = (date: string, today = new Date()) =>
  Math.round((parseDate(date).getTime() - startOfDay(today).getTime()) / 864e5)

export const dayLabel = (d: Date) => `${WEEKDAYS[d.getDay()]} ${d.getDate()}.${d.getMonth() + 1}.`

/** Stoff der Schularbeit kurz: „B1 U1, U2" */
export function examLabel(units: string[]) {
  const byBook = new Map<string, string[]>()
  for (const id of units) {
    const u = getBookUnit(id)
    if (u) byBook.set(u.book, [...(byBook.get(u.book) ?? []), u.short])
  }
  return [...byBook].map(([book, shorts]) => `${getBook(book)?.short} ${shorts.join(', ')}`).join(', ')
}

/** „Mo 30.11.2026" für die Anzeige */
export const longDate = (date: string) => {
  const d = parseDate(date)
  return `${dayLabel(d)}${d.getFullYear()}`
}

/** Aufgaben einer Unidad in sinnvoller Reihenfolge */
function unitTasks(u: BookUnit): PlanItem[] {
  const tasks: PlanItem[] = [{ text: `Vokabeln ${u.label} (Karteikarten, nur offene Wörter)`, to: `/?u=${u.id}&m=card` }]
  for (const g of u.grammar) {
    const id = g.units.find((x) => getUnit(x)) ?? g.units[0]
    tasks.push({ text: `Grammatik: ${g.label.replace(/\*/g, '')}`, to: `/grammar?u=${u.id}&t=${id}` })
  }
  if (u.topics?.length) tasks.push({ text: `Themen ${u.label}: Inhalte und Argumente sammeln`, to: `/writing?u=${u.id}` })
  if (u.extraWord) tasks.push({ text: `„Wort zu viel“ ${u.label}`, to: `/writing?u=${u.id}#extra-word` })
  return tasks
}

/** Lernplan: höchstens 14 Tage, Wiederholung und Probe am Schluss */
export function buildPlan(examDate: string, units: BookUnit[], today = new Date()): PlanDay[] {
  const left = daysUntil(examDate, today)
  if (left <= 0 || units.length === 0) return []
  const n = Math.min(left, 14)
  const first = new Date(startOfDay(parseDate(examDate)).getTime() - n * 864e5)
  const ids = units.map((u) => u.id).join(',')
  const tasks = units.flatMap(unitTasks)
  const finalTasks: PlanItem[] = [
    { text: 'Vokabeln aller Unidades gemischt im Quiz', to: '/?u=exam&m=mc' },
    { text: 'Schreibtrainer: einen Probetext schreiben und mit der Checkliste prüfen', to: '/writing' },
    { text: 'Mix-Test über alle Unidades', to: `/mix?u=${ids}` },
  ]
  const review: PlanItem = { text: 'Alles Unsichere wiederholen: Vokabeln „nur offene“ und Selbsteinschätzung „unsicher“', to: '/plan' }
  const days: PlanItem[][] = Array.from({ length: n }, () => [])
  if (n === 1) {
    days[0].push(...finalTasks, review)
  } else if (n === 2) {
    days[0].push(...tasks)
    days[1].push(...finalTasks, review)
  } else {
    const learn = n - 2
    tasks.forEach((t, i) => days[Math.floor((i * learn) / tasks.length)].push(t))
    days[n - 2].push(...finalTasks)
    days[n - 1].push(review)
  }
  return days
    .map((items, i) => {
      const d = new Date(first.getTime() + i * 864e5)
      return { date: isoDate(d), label: dayLabel(d), items }
    })
    .filter((d) => d.items.length > 0)
}

export interface SelfItem {
  id: string
  text: string
  to: string
}

/** Stoffliste zur Selbsteinschätzung: Grammatik, Kommunikationsziele, Vokabeln je Unidad */
export function selfGroups(units: BookUnit[]): { title: string; items: SelfItem[] }[] {
  return units.map((u) => ({
    title: `${getBook(u.book)?.short ?? ''} ${u.label}: ${u.title}`,
    items: [
      ...u.grammar.map((g, i) => ({
        id: `${u.id}:g${i}`,
        text: g.label.replace(/\*/g, ''),
        to: `/grammar?u=${u.id}&t=${g.units.find((x) => getUnit(x)) ?? g.units[0]}`,
      })),
      ...u.goals.map((goal, i) => ({
        id: `${u.id}:c${i}`,
        text: goal.charAt(0).toUpperCase() + goal.slice(1).replace(/\*/g, ''),
        to: u.topics?.length ? `/writing?u=${u.id}` : `/?u=${u.id}`,
      })),
      { id: `${u.id}:v`, text: `Vokabeln${u.pages ? ` (${u.pages})` : ''}`, to: `/?u=${u.id}` },
    ],
  }))
}
