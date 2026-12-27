// Logik der Lernbox: Vokabel-Antworten, Kartenstapel, Lernplan, Schreibtrainer, Imperativ, gespeicherte Daten.
import { describe, expect, it } from 'vitest'
import { getTextType } from '../content/index.ts'
import { getVerb } from '../content/verbs.ts'
import type { BookUnit } from '../content/types.ts'
import { checkAnswer } from './answer.ts'
import { buildPlan, daysUntil, selfGroups } from './plan.ts'
import { cleanProgress } from './progress.ts'
import { cleanSettings } from './settings.ts'
import { unitOptions } from './shelf.ts'
import { imperativeForms, trainerAnswers } from './verbs.ts'
import { buildDeck, checkVocab, germanAnswers, speakable, vocabAnswers, type VocabItem } from './vocab.ts'
import { countWords, markPhrases, runChecks } from './writing.ts'

const item = (es: string, de: string, key = es): VocabItem => ({ key, unit: 'x', label: 'U', color: '#000000', es, de })

describe('Vokabel-Antworten aus dem Buch', () => {
  it('Klammerzusätze sind optional', () => {
    expect(checkAnswer('rural', vocabAnswers('rural (adj.)'))).toBe('correct')
    expect(checkAnswer('pedir', vocabAnswers('pedir (e → i)'))).toBe('correct')
  })

  it('el/la und -o/-a in beiden Formen', () => {
    const a = vocabAnswers('el/la dueño/-a')
    expect(checkAnswer('el dueño', a)).toBe('correct')
    expect(checkAnswer('la dueña', a)).toBe('correct')
    expect(checkAnswer('el dueña', a)).toBe('wrong')
    const b = vocabAnswers('compartido/-a')
    expect(checkAnswer('compartida', b)).toBe('correct')
  })

  it('Alternativen mit / und Wörter in Klammern', () => {
    const a = vocabAnswers('la familia compuesta/reconstituida')
    expect(checkAnswer('la familia compuesta', a)).toBe('correct')
    expect(checkAnswer('la familia reconstituida', a)).toBe('correct')
    const b = vocabAnswers('ir de compras / hacer compras')
    expect(checkAnswer('hacer compras', b)).toBe('correct')
  })

  it('„alg." darf ausgeschrieben werden oder fehlen', () => {
    const a = vocabAnswers('invitar a alg.')
    expect(checkAnswer('invitar a alguien', a)).toBe('correct')
    expect(checkAnswer('invitar', a)).toBe('correct')
    expect(checkAnswer('invitar a alg.', a)).toBe('correct')
    const b = vocabAnswers('dar bien/mal a alg.')
    expect(checkAnswer('dar bien', b)).toBe('correct')
  })

  it('Deutsch: einzelne Bedeutung genügt, Artikel optional', () => {
    const a = germanAnswers('die Hütte, die Berghütte')
    expect(checkAnswer('Hütte', a)).toBe('correct')
    expect(checkAnswer('die Berghütte', a)).toBe('correct')
    expect(checkAnswer('Haus', a)).toBe('wrong')
  })

  it('Deutsch: „der/die Lehrer/-in" → männliche und weibliche Form', () => {
    const a = germanAnswers('der/die Lehrer/-in')
    expect(checkAnswer('Lehrer', a)).toBe('correct')
    expect(checkAnswer('die Lehrerin', a)).toBe('correct')
    expect(checkAnswer('Lehrling', a)).toBe('wrong')
    const b = germanAnswers('der/die Schriftsteller/-in / der/die Autor/-in')
    expect(checkAnswer('Autorin', b)).toBe('correct')
  })

  it('Buchschreibweisen A2+: „Kunde/in", „auch:", „cliente/-a", „alcalde/-sa"', () => {
    const kunde = germanAnswers('der/die Kunde/in')
    expect(checkAnswer('die Kundin', kunde)).toBe('correct')
    expect(checkAnswer('Kunde', kunde)).toBe('correct')
    expect(checkAnswer('Kundein', kunde)).toBe('wrong')
    expect(checkAnswer('Haut', germanAnswers('hier: das Leder, auch: die Haut'))).toBe('correct')
    expect(checkAnswer('Fahrerin', germanAnswers('der/die Chauffeur/in, Fahrer/in'))).toBe('correct')
    const cliente = vocabAnswers('el/la cliente/-a')
    expect(checkAnswer('la clienta', cliente)).toBe('correct')
    expect(checkAnswer('el cliente', cliente)).toBe('correct')
    expect(cliente).not.toContain('la clientea')
    expect(cliente).not.toContain('la -a')
    expect(checkAnswer('la alcaldesa', vocabAnswers('el/la alcalde/-sa'))).toBe('correct')
    expect(checkAnswer('juguetona', vocabAnswers('juguetón/-a (adj.)'))).toBe('correct')
    expect(checkAnswer('la jefa de personal', vocabAnswers('el/la jefe/-a de personal'))).toBe('correct')
    expect(checkAnswer('hermosa', vocabAnswers('bello/-a (adj.)', ['hermoso/-a']))).toBe('correct')
    expect(checkAnswer('el latinoamericano', vocabAnswers('el/la latino/-a', ['el/la latinoamericano/-a']))).toBe('correct')
  })

  it('Tippen DE → ES: fehlender Artikel und Akzent', () => {
    const w = item('la cabaña', 'die Hütte')
    expect(checkVocab('la cabaña', w, 'de')).toBe('correct')
    expect(checkVocab('cabaña', w, 'de')).toBe('article')
    expect(checkVocab('la cabana', w, 'de')).toBe('accent')
    expect(checkVocab('el piso', w, 'de')).toBe('wrong')
  })

  it('Sprachausgabe ohne Schrägstriche', () => {
    expect(speakable('el/la dueño/-a')).toBe('el dueño, la dueña')
    expect(speakable('rural (adj.)')).toBe('rural')
  })
})

describe('Kartenstapel', () => {
  const words = ['a', 'b', 'c', 'd'].map((x) => item(x, x))
  it('unsichere zuerst, gewusste nur ohne „nur offene"', () => {
    const known = { a: 2, b: 1, c: 1 } as const
    const deck = buildDeck(words, known, true)
    expect(deck.map((w) => w.es).sort()).toEqual(['b', 'c', 'd'])
    expect(new Set(deck.slice(0, 2).map((w) => w.es))).toEqual(new Set(['b', 'c']))
    expect(buildDeck(words, known, false)).toHaveLength(4)
  })
})

describe('Reiter', () => {
  it('jeder Reiter hat einen kurzen, eindeutigen Namen (auch die Wortfelder)', () => {
    for (const shelf of ['a1a2', 'a2p', 'b1', 'fields'] as const) {
      const names = unitOptions(shelf, true, ['b1-u1']).map((o) => o.short ?? o.label)
      expect(new Set(names).size, shelf).toBe(names.length)
      expect(names.filter((n) => n.length > 14), shelf).toEqual([])
    }
  })
})

describe('Lernplan', () => {
  const unit = {
    id: 'b1-u1',
    book: 'b1',
    label: 'Unidad 1',
    short: 'U1',
    order: 1,
    title: 'Test',
    color: '#000000',
    themes: ['x'],
    goals: ['über Reisen sprechen'],
    grammar: [{ label: 'Futuro', units: ['future'] }],
    words: [],
    topics: [{ title: 'T', items: ['a'] }],
    extraWord: { title: 'W', lines: [] },
  } satisfies BookUnit
  const today = new Date(2026, 11, 1)

  it('zählt Tage bis zur Schularbeit', () => {
    expect(daysUntil('2026-12-04', today)).toBe(3)
    expect(daysUntil('2026-12-01', today)).toBe(0)
  })

  it('verteilt Aufgaben und endet mit Probe und Wiederholung', () => {
    const days = buildPlan('2026-12-08', [unit], today)
    expect(days[0].date).toBe('2026-12-01')
    expect(days.at(-1)?.date).toBe('2026-12-07')
    expect(days.at(-1)?.items[0].text).toMatch(/Unsichere/)
    expect(days.at(-2)?.items.some((i) => i.to?.startsWith('/mix'))).toBe(true)
    expect(days.flatMap((d) => d.items).some((i) => i.to === '/grammar?u=b1-u1&t=future')).toBe(true)
  })

  it('höchstens 14 Tage, nichts nach der Schularbeit', () => {
    expect(buildPlan('2027-02-01', [unit], today).length).toBeLessThanOrEqual(14)
    expect(buildPlan('2026-11-30', [unit], today)).toEqual([])
  })

  it('Selbsteinschätzung: Grammatik, Ziele, Vokabeln', () => {
    const [g] = selfGroups([unit])
    expect(g.items.map((i) => i.id)).toEqual(['b1-u1:g0', 'b1-u1:c0', 'b1-u1:v'])
    expect(g.items[1].text).toBe('Über Reisen sprechen')
  })
})

describe('Schreibtrainer', () => {
  const report = getTextType('report')!

  it('zählt Wörter', () => {
    expect(countWords('Hola, ¿qué tal?  El 35 % …')).toBe(5)
  })

  it('prüft Kopf, Überschriften, Konnektoren und Prozent', () => {
    const text = [
      'Fecha: 1 de diciembre',
      'Autor: Leo',
      'Asunto: El móvil',
      '',
      'Introducción',
      'Además, sin embargo, por eso y en resumen es importante que lo sepas.',
      'Análisis',
      'El 35 % usa el móvil.',
      'Problemas',
      'Soluciones',
      'Conclusión',
    ].join('\n')
    const r = runChecks(report, text)
    const ok = (label: RegExp) => r.find((c) => label.test(c.label))?.ok
    expect(ok(/^Kopf/)).toBe(true)
    expect(ok(/Zwischenüberschriften/)).toBe(true)
    expect(ok(/Konnektoren/)).toBe(true)
    expect(ok(/Subjuntivo/)).toBe(true)
    expect(ok(/Prozent/)).toBe(true)
    expect(ok(/Länge/)).toBe(false)
    expect(runChecks(report, 'Solo 35 % de los jóvenes.').find((c) => /Prozent/.test(c.label))?.ok).toBe(false)
  })

  it('markiert Redemittel (längste zuerst)', () => {
    const parts = markPhrases('Por un lado, es importante que vengas.', ['es importante', 'es importante que', 'Por un lado'])
    expect(parts.filter((p) => p.mark).map((p) => p.text)).toEqual(['Por un lado', 'es importante que'])
  })
})

describe('Imperativ und Trainer', () => {
  it('bildet 5 Personen bejaht und verneint', () => {
    const tener = imperativeForms(getVerb('tener')!)!
    expect(tener.affirmative).toEqual(['ten', 'tenga', 'tengamos', 'tened', 'tengan'])
    expect(tener.negative).toEqual(['no tengas', 'no tenga', 'no tengamos', 'no tengáis', 'no tengan'])
    expect(imperativeForms(getVerb('ir')!)!.affirmative[2]).toBe('vamos')
  })

  it('akzeptiert vayamos und den verneinten Imperativ ohne „no"', () => {
    const ir = getVerb('ir')!
    expect(trainerAnswers(ir, 'imp_afirm', 2)).toContain('vayamos')
    expect(checkAnswer('tengas', trainerAnswers(getVerb('tener')!, 'imp_neg', 0))).toBe('correct')
    expect(checkAnswer('no tengas', trainerAnswers(getVerb('tener')!, 'imp_neg', 0))).toBe('correct')
  })
})

describe('Gespeicherte Daten', () => {
  it('beschädigter Fortschritt: Unpassendes fällt weg, Gültiges bleibt', () => {
    const p = cleanProgress({
      exercises: { a: { correct: 3, total: 8, best: 5, at: 1 }, b: 'x', c: null },
      tests: [],
      mix: { label: 1 },
      words: { 'b1-u1|el móvil': 2, x: 3, y: '1' },
      own: { id: 'x' },
      exam: { date: '2026-12-18', units: ['b1-u4', 7] },
      planDone: null,
      self: { 'b1-u4': 1, z: 9 },
      drafts: { report: 'Hola', x: {} },
      best: { q: 4, r: 'viel' },
      vocab: { alt: 2 },
    })
    expect(p.exercises).toEqual({ a: { correct: 3, total: 8, best: 5, at: 1 } })
    expect(p.tests).toEqual({})
    expect(p.mix).toBeUndefined()
    expect(p.words).toEqual({ 'b1-u1|el móvil': 2 })
    expect(p.own).toEqual([])
    expect(p.exam).toEqual({ date: '2026-12-18', units: ['b1-u4'] })
    expect(p.planDone).toEqual({})
    expect(p.self).toEqual({ 'b1-u4': 1 })
    expect(p.drafts).toEqual({ report: 'Hola' })
    expect(p.best).toEqual({ q: 4 })
    expect((p as unknown as Record<string, unknown>).vocab).toEqual({ alt: 2 })
  })

  it('Fortschritt: kein Objekt oder falsches Datum → leer', () => {
    for (const raw of [null, 5, 'x', [1, 2]]) expect(cleanProgress(raw).words).toEqual({})
    expect(cleanProgress({ exam: { date: 20261218, units: [] } }).exam).toBeUndefined()
    expect(cleanProgress({ exam: { date: '18.12.2026', units: [] } }).exam).toBeUndefined()
    expect(cleanProgress({ exam: { date: '2026-12-18', units: null } }).exam).toBeUndefined()
  })

  it('Ansicht: unbekannte Werte → Standard', () => {
    expect(cleanSettings({ shelf: 'b2', unit: null, part: 'X', dir: 'en', open: 'ja', mode: 'quiz', textType: 3 })).toEqual(
      cleanSettings({}),
    )
    const s = cleanSettings({ shelf: 'b1', unit: { b1: 'b1-u4', a2p: 5 }, part: 'E', dir: 'de', open: false, mode: 'type' })
    expect(s).toMatchObject({ shelf: 'b1', unit: { b1: 'b1-u4' }, part: 'E', dir: 'de', open: false, mode: 'type' })
    expect(cleanSettings([])).toEqual(cleanSettings(undefined))
  })
})
