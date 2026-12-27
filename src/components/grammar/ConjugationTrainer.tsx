import { useRef, useState, type CSSProperties, type FormEvent } from 'react'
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

  const ask = (sel: TrainerTense[]) => {
    setQ(newQuestion(sel))
    setTyped('')
    setResult(null)
  }
  const next = () => {
    ask(selected)
    requestAnimationFrame(() => input.current?.focus())
  }
  const toggle = (id: TrainerTense) => {
    const sel = selected.includes(id) ? selected.filter((t) => t !== id) : [...selected, id]
    setSelected(sel)
    ask(sel)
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
      <h2>Konjugations-Trainer</h2>
      {!q || !t ? (
        <p className="lead">Wähle unten mindestens eine Zeit.</p>
      ) : (
        <div>
          <div className="icard short">
            <span className="tab">
              <span>
                {tenseName(q.tense)}
                {q.tense === 'imp_neg' && ' (mit „no“)'}
              </span>
              <span className="num">
                {score.ok} von {score.n} richtig
              </span>
            </span>
            <span className="word" lang="es" style={{ '--n': q.verb.inf.length } as CSSProperties}>
              {q.verb.inf}
            </span>
            <span className="ans">{t.persons[q.person]}</span>
            <span className="hint">{q.verb.de}</span>
          </div>
          <form className="typein" onSubmit={submit}>
            <input
              ref={input}
              type="text"
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              className={result ? `is-${result}` : undefined}
              placeholder="Verbform"
              aria-label="Verbform"
              readOnly={!!result}
              {...spanishInputProps}
            />
            <button type="submit" className="btn dark">
              {result ? 'Weiter' : 'Prüfen'}
            </button>
          </form>
          {!result && <AccentBar onInsert={(ch) => insertChar(input.current, ch, setTyped)} />}
          {result && (
            <>
              <div className={result === 'correct' ? 'fb ok' : result === 'accent' ? 'fb mid' : 'fb bad'}>
                {result === 'correct' ? 'Richtig!' : result === 'accent' ? 'Fast – Akzent! Richtig:' : 'Leider falsch. Richtig:'}{' '}
                <span lang="es">{t.forms[q.person]}</span>
              </div>
              <ul className="form-list" lang="es">
                {t.forms.map((f, i) => (
                  <li key={i} className={i === q.person ? 'cur' : undefined}>
                    <span>{t.persons[i]}</span>
                    <b>{f}</b>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      )}
      <details className="filters">
        <summary>
          Zeiten: {selected.length === trainerTenses.length ? 'alle' : `${selected.length} von ${trainerTenses.length}`}
        </summary>
        <div className="seg" role="group" aria-label="Zeiten wählen">
          {trainerTenses.map((x) => (
            <button
              key={x.id}
              type="button"
              className="chip multi"
              aria-pressed={selected.includes(x.id)}
              onClick={() => toggle(x.id)}
            >
              {x.name}
            </button>
          ))}
        </div>
      </details>
    </div>
  )
}
