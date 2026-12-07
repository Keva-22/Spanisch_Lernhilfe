import { useState } from 'react'
import type { BookUnit } from '../../content/types.ts'
import { recordBest, useProgress } from '../../lib/progress.ts'
import { extraWordSolution } from '../../lib/writing.ts'

/** „Wort zu viel" wie in der Schularbeit: pro Zeile das überflüssige Wort antippen oder „✓ korrekt" */
export default function ExtraWord({ unit }: { unit: BookUnit }) {
  const progress = useProgress()
  const lines = unit.extraWord?.lines ?? []
  const sol = extraWordSolution(lines)
  const [sel, setSel] = useState<(number | null)[]>(() => lines.map(() => null))
  const [check, setCheck] = useState(false)
  const good = sel.filter((s, i) => s === sol[i]).length
  const key = `wzv:${unit.id}`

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

  return (
    <div className="box wzv">
      <div className="row between">
        <h3 lang="es">{unit.extraWord?.title}</h3>
        <span className="num">
          {check ? `${good} / ${lines.length}` : progress.best[key] !== undefined ? `bisher bestes: ${progress.best[key]} / ${lines.length}` : ''}
        </span>
      </div>
      <p className="lead small">Tippe in jeder Zeile das überflüssige Wort an – oder „✓ korrekt“.</p>
      <div className="lines" lang="es">
        {lines.map(([text, extra], li) => {
          const right = check && sel[li] === sol[li]
          return (
            <div key={li} className={'line' + (check ? (right ? ' good' : ' miss') : '')}>
              <span className="n">{li + 1}</span>
              {text.split(' ').map((w, wi) => (
                <button
                  key={wi}
                  type="button"
                  className={'wd' + (sel[li] === wi ? ' sel' : '') + (check && !right && wi === sol[li] ? ' sol' : '')}
                  aria-pressed={sel[li] === wi}
                  onClick={() => pick(li, wi)}
                >
                  {w}
                </button>
              ))}
              <button
                type="button"
                className={'okline' + (sel[li] === -1 ? ' sel' : '')}
                aria-pressed={sel[li] === -1}
                onClick={() => pick(li, -1)}
                lang="de"
              >
                ✓ korrekt
              </button>
              {check && !right && (
                <span className="num why" lang="de">
                  {extra ? `Zu viel: „${extra}“` : 'Diese Zeile ist korrekt.'}
                </span>
              )}
            </div>
          )
        })}
      </div>
      <div className="row">
        <button type="button" className="btn dark" onClick={toggle}>
          {check ? 'Nochmal' : 'Prüfen'}
        </button>
      </div>
    </div>
  )
}
