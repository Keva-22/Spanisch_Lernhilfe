import { useState } from 'react'
import type { ChoiceTask } from '../../content/types.ts'
import { recordBest, useProgress } from '../../lib/progress.ts'
import { shuffle } from '../../lib/random.ts'
import { Rich } from '../Rich.tsx'
import { WithBlank } from '../tasks/shared.tsx'

const MAX = 10

function draw(tasks: ChoiceTask[]) {
  return shuffle(tasks)
    .slice(0, MAX)
    .map((task) => ({ task, options: shuffle(task.options) }))
}

/** Schnell-Quiz neben der Erklärung (wie in der Vorlage), bestes Ergebnis wird gemerkt */
export default function QuickQuiz({ id, tasks }: { id: string; tasks: ChoiceTask[] }) {
  const progress = useProgress()
  const [items, setItems] = useState(() => draw(tasks))
  const [i, setI] = useState(0)
  const [ok, setOk] = useState(0)
  const [picked, setPicked] = useState<string | null>(null)
  const key = `quiz:${id}`

  if (items.length === 0) return null
  const restart = () => {
    setItems(draw(tasks))
    setI(0)
    setOk(0)
    setPicked(null)
  }

  if (i >= items.length) {
    return (
      <div className="quiz box">
        <h3>Quiz geschafft</h3>
        <p className="wc">
          {ok} / {items.length}
        </p>
        <p className="lead">
          Bestes Ergebnis: {Math.max(progress.best[key] ?? 0, ok)} / {items.length}
        </p>
        <button type="button" className="btn dark" onClick={restart}>
          Nochmal (neu gemischt)
        </button>
      </div>
    )
  }

  const { task, options } = items[i]
  const right = picked === task.answer
  const choose = (o: string) => {
    if (picked) return
    setPicked(o)
    const score = ok + (o === task.answer ? 1 : 0)
    setOk(score)
    if (i === items.length - 1) recordBest(key, score)
  }

  return (
    <div className="quiz box">
      <div className="row between">
        <h3>Quiz</h3>
        <span className="num">
          {i + 1} / {items.length} · {ok} richtig
        </span>
      </div>
      <p className="qq" lang="es">
        <WithBlank text={task.prompt} />
      </p>
      <div className="opts">
        {options.map((o) => (
          <button
            key={o}
            type="button"
            className={'opt' + (picked && o === task.answer ? ' right' : '') + (picked === o && !right ? ' wrong' : '')}
            lang="es"
            onClick={() => choose(o)}
          >
            {o}
          </button>
        ))}
      </div>
      {picked && (
        <>
          <div className={right ? 'fb ok' : 'fb bad'}>
            {right ? 'Richtig! ' : 'Nicht ganz. '}
            <small>
              <Rich text={task.reason} />
            </small>
          </div>
          <div className="row next-row">
            <button
              type="button"
              className="btn dark"
              autoFocus
              onClick={() => {
                setI(i + 1)
                setPicked(null)
              }}
            >
              Weiter →
            </button>
          </div>
        </>
      )}
    </div>
  )
}
