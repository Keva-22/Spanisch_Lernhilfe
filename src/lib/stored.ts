// Gespeicherte Daten (localStorage) beim Laden prüfen. Was nicht passt (beschädigt, von einer anderen
// Version), fällt weg – sonst kann ein einziger falscher Wert die ganze Seite weiß lassen.

export const isObject = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v)

export const isNumber = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v)

/** nur die Einträge eines gespeicherten Objekts, die `ok` bestehen */
export function pickEntries<T>(v: unknown, ok: (x: unknown) => boolean): Record<string, T> {
  const out: Record<string, T> = {}
  if (isObject(v)) for (const [k, x] of Object.entries(v)) if (k !== '__proto__' && ok(x)) out[k] = x as T
  return out
}

/** `v`, wenn es einer der erlaubten Werte ist, sonst `fallback` */
export const oneOf = <T>(v: unknown, allowed: readonly T[], fallback: T): T =>
  allowed.includes(v as T) ? (v as T) : fallback
