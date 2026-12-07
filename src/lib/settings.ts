// Ansicht merken (Band, Unidad, Filter, Modus) – nur Bequemlichkeit, eigener localStorage-Eintrag.
import { useSyncExternalStore } from 'react'
import type { BookId, WordPart } from '../content/types.ts'

/** Regal = Band oder meine Wortfelder */
export type Shelf = BookId | 'fields'
export type VocabMode = 'card' | 'mc' | 'type' | 'list'

export interface Settings {
  shelf: Shelf
  /** gewählte Unidad je Regal: Unidad-/Wortfeld-ID, „all" oder „own" */
  unit: Partial<Record<Shelf, string>>
  part: '' | WordPart
  /** Richtung der Frage: „es" = Spanisch zeigen */
  dir: 'es' | 'de'
  open: boolean
  noPassive: boolean
  mode: VocabMode
  textType: string
}

const KEY = 'spanisch-lernhilfe:ui:v1'

const defaults: Settings = {
  shelf: 'a1a2',
  unit: {},
  part: '',
  dir: 'es',
  open: true,
  noPassive: false,
  mode: 'card',
  textType: 'report',
}

function load(): Settings {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? { ...defaults, ...(JSON.parse(raw) as Partial<Settings>) } : defaults
  } catch {
    return defaults
  }
}

let state = load()
const listeners = new Set<() => void>()

export function setSettings(change: Partial<Settings>) {
  state = { ...state, ...change }
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    // ohne Speicher gilt die Auswahl nur bis zum Neuladen
  }
  listeners.forEach((l) => l())
}

export function useSettings(): Settings {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l)
      return () => {
        listeners.delete(l)
      }
    },
    () => state,
  )
}

/** gewählte Unidad im aktuellen Regal */
export const currentUnit = (s: Settings) => s.unit[s.shelf] ?? 'all'

/** Regal und Unidad wählen (z. B. aus einem Link „üben →") */
export function selectUnit(shelf: Shelf, unit: string) {
  setSettings({ shelf, unit: { ...state.unit, [shelf]: unit } })
}

export const getSettings = () => state
