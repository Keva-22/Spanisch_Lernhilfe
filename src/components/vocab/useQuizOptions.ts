import { useState } from 'react'
import { quizOptions, type VocabItem } from '../../lib/vocab.ts'

/**
 * Antworten zur obersten Karte, einmal je Frage gezogen. `pool` ist nach jedem Antippen ein neues Array (der Lernstand
 * ändert sich); die Antworten müssen trotzdem stehen bleiben, sonst ist die falsche Antwort nicht mehr zu sehen.
 */
export function useQuizOptions(deck: VocabItem[] | null, pool: VocabItem[], dir: 'es' | 'de'): VocabItem[] {
  const draw = () => ({ deck, dir, options: deck?.[0] ? quizOptions(deck[0], pool, dir) : [] })
  const [drawn, setDrawn] = useState(draw)
  if (drawn.deck === deck && drawn.dir === dir) return drawn.options
  const next = draw()
  setDrawn(next)
  return next.options
}
