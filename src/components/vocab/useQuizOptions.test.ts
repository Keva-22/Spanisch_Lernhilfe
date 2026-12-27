// Quiz-Antworten: Nach jedem Antippen rendert die Vokabelseite neu und gibt dem Quiz dabei eine neue Wortliste.
import { createElement, useState } from 'react'
import { renderToString } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import type { VocabItem } from '../../lib/vocab.ts'
import { useQuizOptions } from './useQuizOptions.ts'

const words = Array.from(
  { length: 12 },
  (_, i): VocabItem => ({ key: `w${i}`, unit: 'x', label: 'U', color: '#000000', es: `es${i}`, de: `de${i}` }),
)

/** rendert einmal je Stapel und sammelt, welche Antworten jeweils zu sehen sind */
function shownFor(decks: VocabItem[][]) {
  const shown: string[][] = []
  function Probe() {
    const [n, setN] = useState(0)
    shown[n] = useQuizOptions(decks[n], [...words], 'es').map((w) => w.key)
    if (n < decks.length - 1) setN(n + 1)
    return null
  }
  renderToString(createElement(Probe))
  return shown
}

describe('Quiz-Antworten', () => {
  it('bleiben stehen, solange dieselbe Frage zu sehen ist', () => {
    const shown = shownFor([words, words, words, words, words, words])
    expect(shown).toHaveLength(6)
    expect(new Set(shown.map(String)).size).toBe(1)
  })

  it('werden für die nächste Karte neu gezogen, immer mit der richtigen Lösung', () => {
    const [, second] = shownFor([words, words.slice(1)])
    expect(second).toHaveLength(4)
    expect(second).toContain('w1')
  })
})
