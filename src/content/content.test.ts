// Prüft alle Inhalte: IDs, Pflichtfelder, Lösungen, Mindestanzahl, Abgleich mit docs/PLAN.md.
import { describe, expect, it } from 'vitest'
import planMarkdown from '../../docs/PLAN.md?raw'
import { checkAnswer } from '../lib/answer.ts'
import { luminance, unitColors } from '../lib/color.ts'
import { vocabAnswers } from '../lib/vocab.ts'
import { bareWord, extraWordSolution } from '../lib/writing.ts'
import { bookUnits, getUnit, textTypes, units, vocabFields } from './index.ts'
import { areas, books, grades, partLabels } from './meta.ts'
import { tenses } from './tenses.ts'
import { themes } from './themes.ts'
import type { Task } from './types.ts'
import { verbs } from './verbs.ts'

// Zeilen der Plan-Tabellen: | … | `id` | Status |
const planRows = [...planMarkdown.matchAll(/\|\s*`([a-z0-9-]+)`\s*\|\s*(☐|🧪|✅)\s*\|/g)].map((m) => ({
  id: m[1],
  status: m[2],
}))
const plannedIds = new Set(planRows.map((r) => r.id))

const CEFR = ['A1', 'A2', 'A2/B1', 'B1', 'B1/B2']
const LEVELS = ['easy', 'medium', 'hard']
const ARTICLE = /^(el|la|los|las|el\/la) /
const gradeIds = grades.map((g) => g.grade)
const isSlug = (s: string) => /^[a-z0-9]+(-[a-z0-9]+)*$/.test(s)

function checkTask(task: Task, where: string) {
  expect(task.reason?.trim(), `${where}: Begründung fehlt`).toBeTruthy()
  if ('answers' in task && task.answers) {
    expect(task.answers.length, `${where}: keine Lösung`).toBeGreaterThan(0)
    for (const a of task.answers) expect(a.trim(), `${where}: leere Lösung`).toBeTruthy()
  }
  switch (task.type) {
    case 'gap':
      expect(task.text.split('___').length - 1, `${where}: braucht genau eine Lücke ___`).toBe(1)
      break
    case 'choice':
      expect(task.options.length, `${where}: zu wenige Optionen`).toBeGreaterThanOrEqual(2)
      expect(new Set(task.options).size, `${where}: doppelte Optionen`).toBe(task.options.length)
      expect(task.options, `${where}: Lösung nicht unter den Optionen`).toContain(task.answer)
      expect(
        task.options.filter((o) => checkAnswer(o, [task.answer]) === 'correct').length,
        `${where}: mehrere Optionen wären richtig`,
      ).toBe(1)
      break
    case 'table': {
      expect(task.forms, `${where}: Tabelle braucht 6 Formen`).toHaveLength(6)
      for (const f of task.forms) expect(f.trim(), `${where}: leere Form`).toBeTruthy()
      const given = task.given ?? []
      expect(given.every((i) => i >= 0 && i < 6), `${where}: given außerhalb 0–5`).toBe(true)
      expect(given.length, `${where}: alles vorgegeben`).toBeLessThan(6)
      break
    }
    case 'match':
      expect(task.pairs.length, `${where}: mindestens 3 Paare`).toBeGreaterThanOrEqual(3)
      expect(new Set(task.pairs.map((p) => p[0])).size, `${where}: linke Seite doppelt`).toBe(task.pairs.length)
      expect(new Set(task.pairs.map((p) => p[1])).size, `${where}: rechte Seite doppelt`).toBe(task.pairs.length)
      break
    case 'order':
      expect(task.words.length, `${where}: zu wenige Wörter`).toBeGreaterThanOrEqual(2)
      break
    case 'fix':
      expect(checkAnswer(task.wrong, task.answers), `${where}: Fehlersatz würde als richtig gelten`).not.toBe('correct')
      break
    case 'translate':
      expect(task.de.trim(), `${where}: deutscher Satz fehlt`).toBeTruthy()
      break
  }
}

describe('Plan', () => {
  it('enthält IDs und Status', () => {
    expect(planRows.length).toBeGreaterThan(40)
  })

  it('jeder fertige Inhalt ist im Plan abgehakt (✅ oder 🧪) und umgekehrt', () => {
    const existing = new Set([...units, ...vocabFields, ...textTypes, ...bookUnits].map((x) => x.id))
    for (const row of planRows) {
      if (row.status !== '☐') expect(existing.has(row.id), `${row.id} ist im Plan abgehakt, fehlt aber`).toBe(true)
      else expect(existing.has(row.id), `${row.id} existiert – im Plan abhaken`).toBe(false)
    }
  })
})

describe('Einheiten', () => {
  it('haben eindeutige IDs, die im Plan stehen', () => {
    const ids = units.map((u) => u.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const id of ids) {
      expect(isSlug(id), `${id}: ID nur a-z, 0-9, -`).toBe(true)
      expect(plannedIds.has(id), `${id} fehlt in docs/PLAN.md`).toBe(true)
    }
  })

  it('haben eindeutige Übungs-IDs', () => {
    const ids = units.flatMap((u) => u.exercises.map((e) => e.id))
    expect(new Set(ids).size).toBe(ids.length)
    for (const unit of units) {
      for (const e of unit.exercises) expect(e.id.startsWith(`${unit.id}-`), `${e.id}: muss mit ${unit.id}- beginnen`).toBe(true)
    }
  })

  it('haben eindeutige Reihenfolge pro Klasse', () => {
    const keys = units.map((u) => `${u.grade}.${u.order}`)
    expect(new Set(keys).size).toBe(keys.length)
  })

  for (const unit of units) {
    describe(unit.id, () => {
      const mistakes = unit.area === 'mistakes'

      it('hat Klasse, Bereich, Niveau und Texte', () => {
        expect(gradeIds).toContain(unit.grade)
        expect(areas.map((a) => a.id)).toContain(unit.area)
        expect(CEFR).toContain(unit.cefr)
        expect(unit.order).toBeGreaterThan(0)
        expect(unit.title.trim()).toBeTruthy()
        expect(unit.subtitle.trim()).toBeTruthy()
      })

      it('verweist nur auf geplante Voraussetzungen', () => {
        for (const p of unit.prerequisites) {
          expect(p).not.toBe(unit.id)
          expect(plannedIds.has(p), `Voraussetzung ${p} fehlt in docs/PLAN.md`).toBe(true)
        }
      })

      it('hat „Auf einen Blick", Erklärung und Beispiele', () => {
        expect(unit.summary.length).toBeGreaterThan(0)
        expect(unit.explanation.length).toBeGreaterThan(0)
        for (const s of unit.explanation) expect(s.blocks.length, `Abschnitt ${s.title} ist leer`).toBeGreaterThan(0)
        if (mistakes) expect(unit.examples.length).toBeGreaterThanOrEqual(4)
        else {
          expect(unit.examples.length).toBeGreaterThanOrEqual(8)
          expect(unit.examples.length).toBeLessThanOrEqual(12)
        }
      })

      it('hat genug Übungen in den Stufen', () => {
        for (const e of unit.exercises) {
          expect(LEVELS).toContain(e.level)
          expect(e.instruction.trim()).toBeTruthy()
          expect(e.tasks.length).toBeGreaterThan(0)
        }
        const count = (level: string) =>
          unit.exercises.filter((e) => e.level === level).reduce((n, e) => n + e.tasks.length, 0)
        const types = new Set(unit.exercises.flatMap((e) => e.tasks.map((t) => t.type)))
        const required = mistakes ? ['easy', 'medium'] : LEVELS
        for (const level of required) expect(count(level), `Stufe ${level}: mind. 8 Aufgaben`).toBeGreaterThanOrEqual(8)
        expect(types.size, 'zu wenige Übungstypen').toBeGreaterThanOrEqual(mistakes ? 2 : 3)
      })

      it('hat einen Mini-Test mit 10 Aufgaben', () => {
        if (mistakes && !unit.test) return
        expect(unit.test?.length).toBe(10)
      })

      it('hat zu jeder Aufgabe Lösung und Begründung', () => {
        unit.exercises.forEach((e) => e.tasks.forEach((t, i) => checkTask(t, `${e.id} #${i + 1}`)))
        unit.test?.forEach((t, i) => checkTask(t, `${unit.id} Test #${i + 1}`))
      })
    })
  }
})

describe('Wortfelder', () => {
  it('haben eindeutige IDs, die im Plan stehen', () => {
    const ids = vocabFields.map((f) => f.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const id of ids) expect(plannedIds.has(id), `${id} fehlt in docs/PLAN.md`).toBe(true)
  })

  for (const field of vocabFields) {
    it(`${field.id}: 30–50 vollständige Einträge`, () => {
      expect(gradeIds).toContain(field.grade)
      expect(CEFR).toContain(field.cefr)
      expect(field.words.length).toBeGreaterThanOrEqual(30)
      expect(field.words.length).toBeLessThanOrEqual(50)
      const es = field.words.map((w) => w.es)
      expect(new Set(es).size, 'doppelte Wörter').toBe(es.length)
      for (const w of field.words) {
        expect(w.es.trim() && w.de.trim(), `${w.es}: ES/DE fehlt`).toBeTruthy()
        if (w.pos === 'noun') expect(ARTICLE.test(w.es), `${w.es}: Nomen ohne Artikel`).toBe(true)
        expect(checkAnswer(w.es, vocabAnswers(w.es, w.accept))).toBe('correct')
        if (w.example) expect(w.example.es.trim() && w.example.de.trim()).toBeTruthy()
      }
    })
  }
})

describe('Textsorten', () => {
  it('haben eindeutige IDs, die im Plan stehen', () => {
    const ids = textTypes.map((t) => t.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const id of ids) expect(plannedIds.has(id), `${id} fehlt in docs/PLAN.md`).toBe(true)
  })

  for (const t of textTypes) {
    it(`${t.id}: Aufbau, Mustertext und Checkliste`, () => {
      expect(t.structure.length).toBeGreaterThanOrEqual(2)
      for (const part of [...t.structure, ...(t.variant?.structure ?? [])]) {
        expect(part.part.trim() && part.tip.trim(), `${t.id}: Teil ohne Titel/Tipp`).toBeTruthy()
        expect(part.phrases.length, `${t.id} ${part.part}: keine Redemittel`).toBeGreaterThan(0)
      }
      expect(t.model || t.models?.length, `${t.id}: kein Mustertext`).toBeTruthy()
      if (t.model) expect(t.model.text.trim() && t.model.de.trim() && t.model.task.trim()).toBeTruthy()
      for (const m of t.models ?? []) {
        expect(m.title.trim() && m.task.trim(), `${t.id}: Mustertext ohne Titel/Aufgabe`).toBeTruthy()
        expect(m.body.length, `${m.title}: leer`).toBeGreaterThan(0)
        if (m.unit) expect(plannedIds.has(m.unit), `${m.title}: Unidad ${m.unit} fehlt im Plan`).toBe(true)
        for (const r of m.chart?.rows ?? []) expect(r[1]).toBeGreaterThan(0)
      }
      expect(t.checklist.length).toBeGreaterThan(0)
      if (t.words) expect(t.words[0]).toBeLessThan(t.words[1])
      for (const c of t.checks ?? []) {
        if (c.type === 'words') expect(t.words, `${t.id}: Wortzahl-Check ohne words`).toBeTruthy()
        if (c.type === 'phrases') expect(c.items.length).toBeGreaterThanOrEqual(c.min)
      }
    })
  }
})

describe('Buch-Unidades', () => {
  it('haben eindeutige IDs, die im Plan stehen', () => {
    const ids = bookUnits.map((u) => u.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const u of bookUnits) {
      expect(isSlug(u.id) && u.id.startsWith(`${u.book}-`), `${u.id}: ID muss mit ${u.book}- beginnen`).toBe(true)
      expect(plannedIds.has(u.id), `${u.id} fehlt in docs/PLAN.md`).toBe(true)
    }
    const keys = bookUnits.map((u) => `${u.book}.${u.order}`)
    expect(new Set(keys).size, 'Reihenfolge doppelt').toBe(keys.length)
  })

  for (const u of bookUnits) {
    describe(u.id, () => {
      it('hat Band, Titel, Farbe, Themen und Ziele', () => {
        expect(books.map((b) => b.id)).toContain(u.book)
        expect(u.label.trim() && u.short.trim() && u.title.trim()).toBeTruthy()
        expect(u.color).toMatch(/^#[0-9a-f]{6}$/i)
        expect(u.themes.length).toBeGreaterThan(0)
        expect(u.goals.length).toBeGreaterThan(0)
      })

      it('verweist nur auf geplante Grammatik-Einheiten', () => {
        expect(u.grammar.length).toBeGreaterThan(0)
        for (const g of u.grammar) {
          expect(g.label.trim()).toBeTruthy()
          expect(g.units.length, `${g.label}: keine Einheit`).toBeGreaterThan(0)
          for (const id of g.units) expect(plannedIds.has(id) || !!getUnit(id), `${g.label}: ${id} fehlt im Plan`).toBe(true)
        }
      })

      it('hat vollständige Vokabeln ohne Dubletten', () => {
        expect(u.words.length).toBeGreaterThan(0)
        const keys = u.words.map((w) => `${w.es}|${w.part}`)
        const dup = keys.filter((k, i) => keys.indexOf(k) !== i)
        expect(dup, 'doppelte Wörter').toEqual([])
        for (const w of u.words) {
          expect(w.es.trim() && w.de.trim(), `${w.es}: ES/DE fehlt`).toBeTruthy()
          expect(Object.keys(partLabels)).toContain(w.part)
          expect(w.es, `${w.es}: Leerzeichen am Rand`).toBe(w.es.trim())
          expect(checkAnswer(w.es, vocabAnswers(w.es, w.accept)), w.es).toBe('correct')
        }
      })

      it('hat brauchbare Themen und „Wort zu viel"', () => {
        for (const t of u.topics ?? []) {
          expect(t.title.trim()).toBeTruthy()
          expect(t.items?.length || t.proCon || t.table, `${t.title}: leer`).toBeTruthy()
        }
        if (!u.extraWord) return
        const lines = u.extraWord.lines
        expect(lines.length).toBeGreaterThanOrEqual(8)
        const sol = extraWordSolution(lines)
        lines.forEach(([text, extra], i) => {
          if (!extra) return
          expect(sol[i], `Zeile ${i + 1}: „${extra}" kommt nicht vor`).toBeGreaterThanOrEqual(0)
          const count = text.split(' ').filter((w) => bareWord(w) === extra).length
          expect(count, `Zeile ${i + 1}: „${extra}" kommt mehrfach vor`).toBe(1)
        })
        const correct = lines.filter(([, extra]) => !extra).length
        expect(correct, 'korrekte Zeilen').toBeGreaterThanOrEqual(2)
        expect(correct, 'korrekte Zeilen').toBeLessThanOrEqual(lines.length / 2)
      })
    })
  }
})

describe('Verbtabellen', () => {
  const simple = ['present', 'preterite', 'imperfect', 'future', 'conditional', 'subjunctive'] as const

  it('enthalten die Musterverben und 30–35 unregelmäßige Verben', () => {
    expect(new Set(verbs.map((v) => v.inf)).size).toBe(verbs.length)
    expect(verbs.filter((v) => v.regular).map((v) => v.inf)).toEqual(['hablar', 'comer', 'vivir', 'viajar'])
    const irregular = verbs.filter((v) => !v.regular).length
    expect(irregular).toBeGreaterThanOrEqual(30)
    expect(irregular).toBeLessThanOrEqual(35)
  })

  for (const v of verbs) {
    it(`${v.inf}: vollständig und in sich stimmig`, () => {
      for (const tense of simple) {
        expect(v[tense], `${v.inf} ${tense}`).toHaveLength(6)
        for (const f of v[tense]) expect(f.trim()).toBeTruthy()
      }
      // Futuro und Condicional haben denselben Stamm
      const stem = v.future[0].slice(0, -1)
      expect(v.future).toEqual(['é', 'ás', 'á', 'emos', 'éis', 'án'].map((e) => stem + e))
      expect(v.conditional).toEqual(['ía', 'ías', 'ía', 'íamos', 'íais', 'ían'].map((e) => stem + e))
    })
  }

  it('regelmäßige Verben folgen den Endungen', () => {
    const endings = {
      ar: {
        present: ['o', 'as', 'a', 'amos', 'áis', 'an'],
        preterite: ['é', 'aste', 'ó', 'amos', 'asteis', 'aron'],
        imperfect: ['aba', 'abas', 'aba', 'ábamos', 'abais', 'aban'],
        subjunctive: ['e', 'es', 'e', 'emos', 'éis', 'en'],
      },
      er: {
        present: ['o', 'es', 'e', 'emos', 'éis', 'en'],
        preterite: ['í', 'iste', 'ió', 'imos', 'isteis', 'ieron'],
        imperfect: ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían'],
        subjunctive: ['a', 'as', 'a', 'amos', 'áis', 'an'],
      },
      ir: {
        present: ['o', 'es', 'e', 'imos', 'ís', 'en'],
        preterite: ['í', 'iste', 'ió', 'imos', 'isteis', 'ieron'],
        imperfect: ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían'],
        subjunctive: ['a', 'as', 'a', 'amos', 'áis', 'an'],
      },
    }
    for (const v of verbs.filter((x) => x.regular)) {
      const stem = v.inf.slice(0, -2)
      const set = endings[v.inf.slice(-2) as 'ar' | 'er' | 'ir']
      for (const tense of ['present', 'preterite', 'imperfect', 'subjunctive'] as const) {
        expect(v[tense], `${v.inf} ${tense}`).toEqual(set[tense].map((e) => stem + e))
      }
    }
  })
})

describe('Zeitenübersicht', () => {
  it('verweist nur auf geplante Einheiten', () => {
    for (const t of tenses) for (const id of t.units) expect(plannedIds.has(id), `${t.id}: ${id}`).toBe(true)
  })
})

/** Kontrast zweier Farben (WCAG) */
const contrast = (a: string, b: string) => {
  const [x, y] = [luminance(a), luminance(b)].sort((m, n) => n - m)
  return (x + 0.05) / (y + 0.05)
}

it('Schrift ist auf jeder Unidad-Farbe lesbar (mind. 4,5 : 1)', () => {
  for (const u of bookUnits) {
    const c = unitColors(u.color) as Record<string, string>
    expect(contrast(c['--uc'], c['--uc-ink']), u.id).toBeGreaterThan(4.5)
  }
})

describe('Grammatik-Themen', () => {
  it('jede Einheit steht in genau einem Thema (src/content/themes.ts)', () => {
    const listed = themes.flatMap((t) => t.units)
    for (const u of units) expect(listed.filter((id) => id === u.id), `${u.id} fehlt oder steht doppelt`).toHaveLength(1)
    for (const id of listed) expect(!!getUnit(id), `${id} gibt es nicht`).toBe(true)
  })

  it('haben Titel und Beispiel', () => {
    expect(new Set(themes.map((t) => t.id)).size).toBe(themes.length)
    for (const t of themes) expect(isSlug(t.id) && !!t.title && !!t.sample, t.id).toBe(true)
  })

  it('haben eine eigene Farbe, auf der Text und Spanisch lesbar sind (hell und dunkel, mind. 4,5 : 1)', () => {
    expect(new Set(themes.flatMap((t) => t.mark)).size).toBe(themes.length * 2)
    // --ink und --es aus src/index.css
    for (const t of themes) {
      for (const text of ['#1d1c21', '#2746bf']) expect(contrast(t.mark[0], text), `${t.id} hell`).toBeGreaterThan(4.5)
      for (const text of ['#ecebf0', '#a9b8ff']) expect(contrast(t.mark[1], text), `${t.id} dunkel`).toBeGreaterThan(4.5)
    }
  })
})
