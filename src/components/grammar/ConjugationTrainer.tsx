import { useRef, useState, type FormEvent } from 'react'
import { checkAnswer, type CheckResult } from '../../lib/answer.ts'
import { insertChar, spanishInputProps } from '../../lib/input.ts'
import { pick } from '../../lib/random.ts'
import { trainerAnswers, trainerForms, trainerTenses, type TrainerTense } from '../../lib/verbs.ts'
import { verbs, type Verb } from '../../content/verbs.ts'
import AccentBar from '../AccentBar.tsx'

/** haber nur als Hilfsverb – nicht abfragen */
const POOL = verbs.filter((v) => v.inf !== 'haber')

interface Question {
  verb: Verb
  tense: TrainerTense
  person: number
}

function newQuestion(selected: TrainerTense[]): Question | null {
  if (selected.length === 0) return null
  const tense = pick(selected)
  const verb = pick(POOL.filter((v) => trainerForms(v, tense)))
  const persons = trainerForms(verb, tense)!.persons.length
  return { verb, tense, person: Math.floor(Math.random() * persons) }
}

/** Konjugations-Trainer wie in der Vorlage: Zeiten wählen, zufälliges Verb und Person */
export default function ConjugationTrainer() {
  const [selected, setSelected] = useState<TrainerTense[]>(trainerTenses.map((t) => t.id))
  const [q, setQ] = useState<Question | null>(() => newQuestion(selected))
  const [typed, setTyped] = useState('')
  const [result, setResult] = useState<CheckResult | null>(null)
  const [score, setScore] = useState({ ok: 0, n: 0 })
  const input = useRef<HTMLInputElement>(null)

  const next = (sel = selected) => {
    setQ(newQuestion(sel))
    setTyped('')
    setResult(null)
    requestAnimationFrame(() => input.current?.focus())
  }
  const toggle = (id: TrainerTense) => {
    const sel = selected.includes(id) ? selected.filter((t) => t !== id) : [...selected, id]
    setSelected(sel)
    next(sel)
  }
  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!q) return
    if (result) return next()
    if (!typed.trim()) return
    const r = checkAnswer(typed, trainerAnswers(q.verb, q.tense, q.person))
    setResult(r)
    setScore((s) => ({ ok: s.ok + (r === 'correct' ? 1 : 0), n: s.n + 1 }))
  }

  const t = q && trainerForms(q.verb, q.tense)
  const tenseName = (id: TrainerTense) => trainerTenses.find((x) => x.id === id)?.name ?? id

  return (
    <div className="trainer">
      <div className="row between">
        <h2>Konjugations-Trainer</h2>
        <span className="num">
          {score.ok} / {score.n} richtig
        </span>
      </div>
      <div className="seg" role="group" aria-label="Zeiten wählen">
        {trainerTenses.map((x) => (
          <button key={x.id} type="button" className="chip" aria-pressed={selected.includes(x.id)} onClick={() => toggle(x.id)}>
            {x.name}
          </button>
        ))}
      </div>
      {!q || !t ? (
        <p className="lead">Wähle oben mindestens eine Zeit.</p>
      ) : (
        <div>
          <p className="q">
            <span lang="es">{q.verb.inf}</span> <span className="q-de">{q.verb.de}</span>
          </p>
          <p className="meta">
            {tenseName(q.tense)} · <b>{t.persons[q.person]}</b>
            {q.tense === 'imp_neg' && ' · mit „no“'}
          </p>
          <form className="typein" onSubmit={submit}>
            <input
              ref={input}
              type="text"
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              aria-label="Verbform"
              readOnly={!!result}
              {...spanishInputProps}
            />
            <button type="submit" className="btn dark">
              {result ? 'Weiter →' : 'Prüfen'}
            </button>
          </form>
          {!result && <AccentBar onInsert={(ch) => insertChar(input.current, ch, setTyped)} />}
          {result && (
            <>
              <div className={result === 'correct' ? 'fb ok' : result === 'accent' ? 'fb mid' : 'fb bad'}>
                {result === 'correct' ? 'Richtig!' : result === 'accent' ? 'Fast – Akzent!' : 'Richtig ist:'}{' '}
                <b lang="es">{t.forms[q.person]}</b>
              </div>
              <div className="formrow" lang="es">
                {t.forms.map((f, i) => (
                  <span key={i} className={i === q.person ? 'cur' : undefined}>
                    <small>{t.persons[i]}</small> <b>{f}</b>
                  </span>
                ))}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  )
}
