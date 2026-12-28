import { useState } from 'react'
import type { BookUnit } from '../../content/types.ts'
import { spread } from '../../lib/media.ts'
import { recordBest, useProgress } from '../../lib/progress.ts'
import { extraWordSolution } from '../../lib/writing.ts'

/** „Wort zu viel" wie in der Schularbeit: pro Zeile das überflüssige Wort antippen oder „korrekt" */
export default function ExtraWord({ unit }: { unit: BookUnit }) {
  const progress = useProgress()
  const lines = unit.extraWord?.lines ?? []
  const sol = extraWordSolution(lines)
  const [sel, setSel] = useState<(number | null)[]>(() => lines.map(() => null))
  const [check, setCheck] = useState(false)
  const good = sel.filter((s, i) => s === sol[i]).length
  const key = `wzv:${unit.id}`
  const best = progress.best[key]

  const pick = (line: number, word: number) => {
    if (check) return
    setSel((s) => s.map((x, i) => (i === line ? (x === word ? null : word) : x)))
  }
  const toggle = () => {
    if (check) {
      setSel(lines.map(() => null))
      setCheck(false)
    } else {
      recordBest(key, good)
      setCheck(true)
    }
  }
  /** nach dem Prüfen: falsche Wahl durchstreichen, Lösung mit Häkchen zeigen */
  const mark = (line: number, word: number) =>
    !check || sel[line] === sol[line] ? '' : word === sol[line] ? ' right' : word === sel[line] ? ' wrong' : ''

  return (
    <div className="extra-word">
      <div className="exercise-head">
        <h3 lang="es">{unit.extraWord?.title}</h3>
        {best !== undefined && (
          <span className="badge">
            Bestes Ergebnis {best}/{lines.length}
          </span>
        )}
      </div>
      <p className="instruction">Tippe in jeder Zeile das überflüssige Wort an oder „korrekt“.</p>
      <ol className="ruled task-list spread" style={spread(lines.length)} lang="es">
        {lines.map(([text, extra], li) => {
          const right = sel[li] === sol[li]
          return (
            <li key={li} data-no={li + 1} className={check ? (right ? 'ok' : 'bad') : undefined}>
              <div className="words">
                {text.split(' ').map((w, wi) => (
                  <button
                    key={wi}
                    type="button"
                    className={'wd' + mark(li, wi)}
                    aria-pressed={sel[li] === wi}
                    onClick={() => pick(li, wi)}
                  >
                    {w}
                  </button>
                ))}
                <button
                  type="button"
                  className={'chip' + mark(li, -1)}
                  aria-pressed={sel[li] === -1}
                  onClick={() => pick(li, -1)}
                  lang="de"
                >
                  korrekt
                </button>
              </div>
              {check && !right && (
                <p className="reason" lang="de">
                  {extra ? `Zu viel: „${extra}“` : 'Diese Zeile ist korrekt.'}
                </p>
              )}
            </li>
          )
        })}
      </ol>
      <div className="exercise-foot">
        <button type="button" className="btn dark" onClick={toggle}>
          {check ? 'Nochmal' : 'Prüfen'}
        </button>
        <span role="status">{check && `${good} von ${lines.length} richtig`}</span>
      </div>
    </div>
  )
}
