// Fortschritt im localStorage: Übungen, Tests, Vokabeln (gewusst/unsicher), eigene Wörter, Schularbeit,
// Lernplan, Selbsteinschätzung, Entwürfe. Ein Eintrag, Version bleibt v1 (neue Felder werden ergänzt).
import { useSyncExternalStore } from 'react'
import { isNumber, isObject, pickEntries } from './stored.ts'

export interface ExerciseResult {
  correct: number
  total: number
  best: number
  at: number
}

export interface TestResult {
  points: number
  max: number
  best: number
  at: number
}

/** 1 = unsicher, 2 = gewusst (wie in der Lernbox-Vorlage) */
export type Known = 1 | 2

/** Selbsteinschätzung: 0 = unsicher, 1 = geht so, 2 = sicher */
export type SelfRating = 0 | 1 | 2

export interface OwnWord {
  id: string
  es: string
  de: string
}

export interface Exam {
  /** JJJJ-MM-TT */
  date: string
  /** Unidad-IDs */
  units: string[]
}

export interface ProgressData {
  exercises: Record<string, ExerciseResult>
  tests: Record<string, TestResult>
  mix?: { label: string; points: number; max: number; at: number }
  /** Schlüssel aus wordKey() */
  words: Record<string, Known>
  own: OwnWord[]
  exam?: Exam
  /** abgehakte Lernplan-Punkte: „JJJJ-MM-TT:Nr." */
  planDone: Record<string, boolean>
  self: Record<string, SelfRating>
  /** Entwürfe im Schreibtrainer je Textsorte */
  drafts: Record<string, string>
  /** Bestwerte (Schnell-Quiz, „Wort zu viel") */
  best: Record<string, number>
}

const STORAGE_KEY = 'spanisch-lernhilfe:progress:v1'

const empty = (): ProgressData => ({
  exercises: {},
  tests: {},
  words: {},
  own: [],
  planDone: {},
  self: {},
  drafts: {},
  best: {},
})

const isText = (x: unknown) => typeof x === 'string'

/** gespeicherten Fortschritt prüfen: unpassende Einträge fallen weg, unbekannte Felder bleiben erhalten */
export function cleanProgress(raw: unknown): ProgressData {
  const p = isObject(raw) ? raw : {}
  const { mix, exam } = p
  return {
    ...p,
    exercises: pickEntries(p.exercises, (x) => isObject(x) && isNumber(x.correct) && isNumber(x.total) && isNumber(x.best)),
    tests: pickEntries(p.tests, (x) => isObject(x) && isNumber(x.points) && isNumber(x.max) && isNumber(x.best)),
    mix: isObject(mix) && isText(mix.label) && isNumber(mix.points) && isNumber(mix.max) ? (mix as ProgressData['mix']) : undefined,
    words: pickEntries(p.words, (x) => x === 1 || x === 2),
    own: Array.isArray(p.own) ? p.own.filter((w) => isObject(w) && isText(w.id) && isText(w.es) && isText(w.de)) : [],
    exam:
      isObject(exam) && isText(exam.date) && /^\d{4}-\d{2}-\d{2}$/.test(exam.date) && Array.isArray(exam.units)
        ? { date: exam.date, units: exam.units.filter(isText) }
        : undefined,
    planDone: pickEntries(p.planDone, (x) => typeof x === 'boolean'),
    self: pickEntries(p.self, (x) => x === 0 || x === 1 || x === 2),
    drafts: pickEntries(p.drafts, isText),
    best: pickEntries(p.best, isNumber),
  }
}

function load(): ProgressData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? cleanProgress(JSON.parse(raw)) : empty()
  } catch {
    return empty()
  }
}

let state = load()
const listeners = new Set<() => void>()

function update(change: (p: ProgressData) => ProgressData) {
  state = change(state)
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // Speichern nicht möglich (z. B. privater Modus) – Fortschritt gilt dann nur bis zum Neuladen.
  }
  listeners.forEach((listener) => listener())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function useProgress(): ProgressData {
  return useSyncExternalStore(subscribe, () => state)
}

export const getProgress = () => state

export function recordExercise(id: string, correct: number, total: number) {
  update((p) => ({
    ...p,
    exercises: {
      ...p.exercises,
      [id]: { correct, total, best: Math.max(correct, p.exercises[id]?.best ?? 0), at: Date.now() },
    },
  }))
}

export function recordTest(unitId: string, points: number, max: number) {
  update((p) => ({
    ...p,
    tests: {
      ...p.tests,
      [unitId]: { points, max, best: Math.max(points, p.tests[unitId]?.best ?? 0), at: Date.now() },
    },
  }))
}

export function recordMix(label: string, points: number, max: number) {
  update((p) => ({ ...p, mix: { label, points, max, at: Date.now() } }))
}

/** Vokabel-Schlüssel: Unidad- bzw. Wortfeld-ID + spanisches Wort (eigene Wörter: „own|<id>") */
export const wordKey = (unitId: string, es: string) => `${unitId}|${es}`

export function markWord(key: string, known: Known) {
  update((p) => ({ ...p, words: { ...p.words, [key]: known } }))
}

export function resetWords(keys?: string[]) {
  update((p) => {
    if (!keys) return { ...p, words: {} }
    const words = { ...p.words }
    for (const k of keys) delete words[k]
    return { ...p, words }
  })
}

export function addOwnWord(es: string, de: string) {
  const word: OwnWord = { id: Date.now().toString(36), es, de }
  update((p) => ({ ...p, own: [...p.own, word] }))
}

export function removeOwnWord(id: string) {
  update((p) => {
    const words = { ...p.words }
    delete words[`own|${id}`]
    return { ...p, own: p.own.filter((w) => w.id !== id), words }
  })
}

export function setExam(exam: Exam | undefined) {
  update((p) => ({ ...p, exam, planDone: exam?.date === p.exam?.date ? p.planDone : {} }))
}

export function setPlanDone(key: string, done: boolean) {
  update((p) => ({ ...p, planDone: { ...p.planDone, [key]: done } }))
}

export function setSelf(id: string, rating: SelfRating | undefined) {
  update((p) => {
    const self = { ...p.self }
    if (rating === undefined) delete self[id]
    else self[id] = rating
    return { ...p, self }
  })
}

export function saveDraft(id: string, text: string) {
  update((p) => ({ ...p, drafts: { ...p.drafts, [id]: text } }))
}

export function recordBest(id: string, score: number) {
  update((p) => ({ ...p, best: { ...p.best, [id]: Math.max(score, p.best[id] ?? 0) } }))
}

export function resetProgress() {
  update(() => empty())
}
