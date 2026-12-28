import { useCallback, useSyncExternalStore, type CSSProperties } from 'react'

/** großer Monitor: mehr nebeneinander – derselbe Wert wie im Abschnitt „große Monitore“ in src/index.css */
export const WIDE = 'screen and (min-width: 1500px)'

/** Klasse .spread: am großen Monitor zwei Heftseiten, erst links hinunter, dann rechts (n = Anzahl der Zeilen) */
export const spread = (n: number) => ({ '--half': Math.ceil(n / 2) }) as CSSProperties

/** ob eine Media Query gerade zutrifft; ändert sich mit der Fenstergröße */
export function useMedia(query: string): boolean {
  const subscribe = useCallback(
    (listener: () => void) => {
      const media = window.matchMedia(query)
      media.addEventListener('change', listener)
      return () => media.removeEventListener('change', listener)
    },
    [query],
  )
  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches)
}
