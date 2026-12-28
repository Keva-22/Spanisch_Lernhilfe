// Grammatik-Tab: Namen und Links der Buchthemen, Verweise auf Einheiten, gemerkte Ansicht.
import { describe, expect, it } from 'vitest'
import { bookUnits, getBookUnit, themeOfUnit, unitNumber } from '../content/index.ts'
import { splitRefs, splitTopic, topicIndex, topicLink } from './grammar.ts'
import { buildPlan, selfGroups } from './plan.ts'
import { cleanSettings } from './settings.ts'
import { trainerTenses } from './verbs.ts'

/** Thema, das ein Link öffnet */
function opened(link: string) {
  const params = new URLSearchParams(link.split('?')[1])
  const bu = getBookUnit(params.get('u') ?? '')!
  return bu.grammar[topicIndex(bu, params.get('t') ?? '')]
}

describe('Buchthemen', () => {
  it('trennt „Wiederholung“ und „Zusatz“ vom Namen', () => {
    expect(splitTopic('Wiederholung: Futuro')).toEqual({ kind: 'Wiederholung', name: 'Futuro' })
    expect(splitTopic('Wiederholung (keine neue Grammatik): Vergleiche')).toEqual({ kind: 'Wiederholung', name: 'Vergleiche' })
    expect(splitTopic('Wiederholung Unidad 4–5: Imperfecto')).toEqual({ kind: 'Wiederholung', name: 'Unidad 4–5: Imperfecto' })
    expect(splitTopic('Zusatz: *aunque*')).toEqual({ kind: 'Zusatz', name: '*aunque*' })
    expect(splitTopic('Indirekte Rede (Zusatz: in der Vergangenheit)').kind).toBeUndefined()
  })

  it('Namen beginnen groß, spanische bleiben wie im Buch', () => {
    expect(splitTopic('die Verben *ser* und *llamarse*').name).toBe('Die Verben *ser* und *llamarse*')
    expect(splitTopic('Wiederholung: bejahter Imperativ').name).toBe('Bejahter Imperativ')
    expect(splitTopic('*conmigo / contigo*').name).toBe('*conmigo / contigo*')
  })

  it('kein Name aus den Büchern behält einen Rest davon', () => {
    for (const u of bookUnits)
      for (const g of u.grammar) expect(splitTopic(g.label).name, g.label).not.toMatch(/^(Wiederholung|Zusatz|[\s(:]|$)/)
  })

  it('jeder Link öffnet genau sein Thema', () => {
    for (const u of bookUnits) u.grammar.forEach((g, i) => expect(opened(topicLink(u, i)), g.label).toBe(g))
  })

  it('findet Themen auch über die Einheit (ältere Links), sonst −1', () => {
    const u1 = getBookUnit('b1-u1')!
    expect(u1.grammar[topicIndex(u1, 'future')].label).toBe('Wiederholung: Futuro')
    for (const t of ['', 'gibt-es-nicht', '99', '-1', '1.5']) expect(topicIndex(u1, t), t).toBe(-1)
  })

  it('Lernplan und Stoffliste führen zum richtigen Thema', () => {
    for (const u of bookUnits) {
      const plan = buildPlan('2026-12-20', [u], new Date(2026, 11, 1)).flatMap((d) => d.items)
      const self = selfGroups([u])[0].items
      u.grammar.forEach((g, i) => {
        const text = g.label.replace(/\*/g, '')
        expect(opened(plan.find((p) => p.text === `Grammatik: ${text}`)!.to!), text).toBe(g)
        expect(opened(self.find((s) => s.id === `${u.id}:g${i}`)!.to), text).toBe(g)
      })
    }
  })
})

describe('Verweise auf Einheiten', () => {
  const refs = (text: string) => splitRefs(text).map((p) => (p.unit ? `[${p.text}=${p.unit.id}]` : p.text)).join('')

  it('macht aus Nummern Verweise', () => {
    expect(refs('Die Formen kennst du aus Einheit 7.4. Neu ist …')).toBe(
      'Die Formen kennst du aus [Einheit 7.4=subjunctive-present]. Neu ist …',
    )
    expect(refs('(→ 8.1)')).toBe('(→ [8.1=reported-speech])')
    expect(refs('Einheiten 6.1 (Perfecto) und 6.3')).toBe('Einheiten [6.1=present-perfect] (Perfecto) und [6.3=imperfect]')
  })

  it('lässt andere Zahlen in Ruhe', () => {
    for (const text of ['halb neun = 8.30 Uhr', 'um 16.50 Uhr', '7.499 Euro', 'kein Verweis', '']) expect(refs(text)).toBe(text)
  })

  it('Nummer und Verweis passen zusammen', () => {
    for (const p of splitRefs('5.2 6.9 7.11 8.4')) if (p.unit) expect(unitNumber(p.unit)).toBe(p.text)
  })
})

describe('Farben und Ansicht', () => {
  it('jede Zeit im Trainer gehört zu einem Thema', () => {
    const theme = (id: string) => themeOfUnit(trainerTenses.find((t) => t.id === id)!.unit)?.id
    for (const t of trainerTenses) expect(themeOfUnit(t.unit), t.id).toBeDefined()
    expect(['preterite', 'pluperfect', 'conditional', 'subjunctive', 'imp_neg'].map(theme)).toEqual([
      'past', 'past', 'future', 'subjunctive', 'imperative',
    ])
  })

  it('gemerkte Ansicht wird geprüft', () => {
    expect(cleanSettings({ grammar: 'themes' }).grammar).toBe('themes')
    for (const wrong of ['quatsch', 7, null, undefined]) expect(cleanSettings({ grammar: wrong }).grammar).toBe('units')
  })
})
