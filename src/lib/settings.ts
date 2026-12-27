// Ansicht merken (Band, Unidad, Filter, Modus) – nur Bequemlichkeit, eigener localStorage-Eintrag.
import { useSyncExternalStore } from 'react'
import type { BookId, WordPart } from '../content/types.ts'
import { isObject, oneOf, pickEntries } from './stored.ts'

/** Regal = Band oder meine Wortfelder */
export type Shelf = BookId | 'fields'
export type VocabMode = 'card' | 'mc' | 'type' | 'list'
/** Bereiche im Grammatik-Tab */
export type GrammarView = 'units' | 'themes' | 'verbs'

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
  grammar: GrammarView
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
  grammar: 'units',
}

/** gespeicherte Ansicht prüfen: Unbekanntes wird durch den Standardwert ersetzt */
export function cleanSettings(raw: unknown): Settings {
  const s = isObject(raw) ? raw : {}
  return {
    shelf: oneOf<Shelf>(s.shelf, ['a1a2', 'a2p', 'b1', 'fields'], defaults.shelf),
    unit: pickEntries(s.unit, (x) => typeof x === 'string'),
    part: oneOf<Settings['part']>(s.part, ['', 'L', 'E', 'P', 'A'], defaults.part),
    dir: oneOf<Settings['dir']>(s.dir, ['es', 'de'], defaults.dir),
    open: typeof s.open === 'boolean' ? s.open : defaults.open,
    noPassive: typeof s.noPassive === 'boolean' ? s.noPassive : defaults.noPassive,
    mode: oneOf<VocabMode>(s.mode, ['card', 'mc', 'type', 'list'], defaults.mode),
    textType: typeof s.textType === 'string' ? s.textType : defaults.textType,
    grammar: oneOf<GrammarView>(s.grammar, ['units', 'themes', 'verbs'], defaults.grammar),
  }
}

function load(): Settings {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? cleanSettings(JSON.parse(raw)) : defaults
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

/** Ansicht auf den Standard zurücksetzen (z. B. nach einem Fehler) */
export const resetSettings = () => setSettings(defaults)

/** gewählte Unidad im aktuellen Regal */
export const currentUnit = (s: Settings) => s.unit[s.shelf] ?? 'all'

/** Regal und Unidad wählen (z. B. aus einem Link „üben →") */
export function selectUnit(shelf: Shelf, unit: string) {
  setSettings({ shelf, unit: { ...state.unit, [shelf]: unit } })
}

export const getSettings = () => state
