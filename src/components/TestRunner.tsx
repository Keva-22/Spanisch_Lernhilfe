import { useState, type CSSProperties } from 'react'
import type { Task } from '../content/types.ts'
import { taskPrompt, taskSolution } from '../lib/tasks.ts'
import { Rich } from './Rich.tsx'
import TaskView from './tasks/TaskView.tsx'

export interface TestItem {
  key: string
  task: Task
  instruction: string
  /** Herkunft (Titel der Einheit) – für die Auswertung im Mix-Test */
  source?: string
}

const pointsOf = (item: TestItem) => item.task.points ?? 1

function rating(percent: number) {
  if (percent >= 90) return 'Ausgezeichnet!'
  if (percent >= 75) return 'Gut gemacht!'
  if (percent >= 50) return 'Solide – wiederhole die Fehler.'
  return 'Noch einmal üben – schau dir die Erklärung an.'
}

/** Test: eine Aufgabe nach der anderen, Punkte, Auswertung, „Falsche wiederholen" */
export default function TestRunner({
  items,
  onFinish,
}: {
  items: TestItem[]
  /** nur beim ersten Durchgang (nicht bei „Falsche wiederholen") */
  onFinish?: (points: number, max: number) => void
}) {
  const [queue, setQueue] = useState(items)
  const [pos, setPos] = useState(0)
  const [results, setResults] = useState<boolean[]>([])
  const [practice, setPractice] = useState(false)
  const [round, setRound] = useState(0)

  const max = queue.reduce((sum, item) => sum + pointsOf(item), 0)
  const points = queue.reduce((sum, item, i) => sum + (results[i] ? pointsOf(item) : 0), 0)
  const finished = pos >= queue.length
  const answered = results[pos] !== undefined

  const next = () => {
    if (pos + 1 >= queue.length && !practice) onFinish?.(points, max)
    setPos(pos + 1)
  }

  const restartWith = (list: TestItem[], asPractice: boolean) => {
    setQueue(list)
    setPos(0)
    setResults([])
    setPractice(asPractice)
    setRound((r) => r + 1)
  }

  if (queue.length === 0) return <p className="muted">Keine Aufgaben vorhanden.</p>

  if (finished) {
    const percent = Math.round((points / max) * 100)
    const wrongItems = queue.filter((_, i) => !results[i])
    const sources = [...new Set(queue.map((item) => item.source).filter(Boolean))] as string[]
    return (
      <div className="test-result">
        <div className="icard short">
          <span className="tab">
            <span>{practice ? 'Wiederholung, wird nicht gespeichert' : 'Ergebnis'}</span>
            <span className="num">{percent} %</span>
          </span>
          <span className="word" style={{ '--n': 14 } as CSSProperties}>
            {points} / {max} Punkte
          </span>
          <span>{rating(percent)}</span>
        </div>

        {sources.length > 1 && (
          <div>
            <h2>Auswertung pro Einheit</h2>
            <ul className="plain">
              {sources.map((source) => {
                const own = queue.map((item, i) => ({ item, ok: results[i] })).filter((x) => x.item.source === source)
                return (
                  <li key={source}>
                    {source}: <strong>{own.filter((x) => x.ok).length}/{own.length}</strong> richtig
                  </li>
                )
              })}
            </ul>
          </div>
        )}

        <div className="answers">
          <h2>Deine Antworten</h2>
          <ol className="ruled task-list review-list">
            {queue.map((item, i) => (
              <li key={item.key} data-no={i + 1} className={results[i] ? 'ok' : 'bad'}>
                <span className="sr-only">{results[i] ? 'Richtig: ' : 'Falsch: '}</span>
                <Rich text={taskPrompt(item.task)} />
                {!results[i] && (
                  <p>
                    Lösung:{' '}
                    <span className="es" lang="es">
                      {taskSolution(item.task)}
                    </span>
                  </p>
                )}
              </li>
            ))}
          </ol>
        </div>

        <div className="task-actions">
          {wrongItems.length > 0 && (
            <button type="button" className="btn btn-primary" onClick={() => restartWith(wrongItems, true)}>
              Falsche wiederholen ({wrongItems.length})
            </button>
          )}
          <button type="button" className="btn" onClick={() => restartWith(items, false)}>
            Test neu starten
          </button>
        </div>
      </div>
    )
  }

  const item = queue[pos]
  return (
    <div className="test-runner">
      <div className="test-progress">
        <span>
          Aufgabe {pos + 1} von {queue.length}
        </span>
        <span>
          {points} Punkt{points === 1 ? '' : 'e'}
        </span>
      </div>
      <div className="bar">
        <span style={{ width: `${(pos / queue.length) * 100}%` }} />
      </div>
      {item.source && <p className="muted small">{item.source}</p>}
      <p className="instruction">
        <Rich text={item.instruction} />
      </p>
      <ol className="ruled task-list">
        <li key={`${round}-${pos}`} value={pos + 1} data-no={pos + 1}>
          <TaskView
            task={item.task}
            onDone={(ok) =>
              setResults((r) => {
                const copy = [...r]
                copy[pos] = ok
                return copy
              })
            }
          />
          {answered && (
            <button type="button" className="btn btn-primary test-next" onClick={next} autoFocus>
              {pos + 1 >= queue.length ? 'Auswerten' : 'Weiter'}
            </button>
          )}
        </li>
      </ol>
    </div>
  )
}
