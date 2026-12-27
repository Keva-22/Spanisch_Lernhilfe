import { useState, type CSSProperties } from 'react'
import { getBookUnit } from '../../content/index.ts'
import type { ModelText, TextType } from '../../content/types.ts'
import { textOn } from '../../lib/color.ts'
import { countWords, markPhrases } from '../../lib/writing.ts'

const letter = (i: number) => String.fromCharCode(65 + i)

function Chart({ chart }: { chart: NonNullable<ModelText['chart']> }) {
  const max = Math.max(...chart.rows.map((r) => r[1]))
  const marked = chart.rows.some((r) => r[2])
  return (
    <div className="chart">
      <h4 lang="es">{chart.title}</h4>
      <div className="cap">{chart.caption}</div>
      {chart.rows.map(([label, value, hi]) => (
        <div className="crow" key={label}>
          <span lang="es">{label}</span>
          <div className={hi || (!marked && value === max) ? 'b hi' : 'b'} style={{ width: `${(value / max) * 100}%` }} />
          <span className="v">{value} %</span>
        </div>
      ))}
    </div>
  )
}

function Marked({ text, phrases, on }: { text: string; phrases: string[]; on: boolean }) {
  if (!on) return <>{text}</>
  return (
    <>
      {markPhrases(text, phrases).map((c, i) => (c.mark ? <mark key={i}>{c.text}</mark> : <span key={i}>{c.text}</span>))}
    </>
  )
}

/** Mustertexte: Aufgabe, Grafik, Text mit markierten Redemitteln */
export default function ModelTexts({ t }: { t: TextType }) {
  const [index, setIndex] = useState(0)
  const [mark, setMark] = useState(true)
  const models = t.models ?? []
  if (models.length === 0 && !t.model) return null

  if (models.length === 0 && t.model) {
    return (
      <div className="sec">
        <h2>Mustertext</h2>
        <div className="model">
          <div className="assignment">
            <p>
              <b>Aufgabe:</b> {t.model.task}
            </p>
          </div>
          <div className="paper">
            <p className="pre" lang="es">
              {t.model.text}
            </p>
            <details>
              <summary>Übersetzung</summary>
              <p className="pre">{t.model.de}</p>
            </details>
            <p className="gram">{countWords(t.model.text)} Wörter</p>
          </div>
        </div>
      </div>
    )
  }

  const m = models[Math.min(index, models.length - 1)]
  const unit = m.unit ? getBookUnit(m.unit) : undefined
  const color = unit?.color ?? '#2f6f8f'
  const style = { '--uc': color, '--uc-ink': textOn(color) } as CSSProperties
  const words = countWords(m.body.map((b) => b[1]).join(' '))
  const charts = models.some((x) => x.chart)

  return (
    <div className="sec">
      <h2>Mustertexte</h2>
      <div className="row between">
        <div className="seg" role="group" aria-label="Mustertext wählen">
          {models.map((x, i) => {
            const c = (x.unit && getBookUnit(x.unit)?.color) || '#2f6f8f'
            return (
              <button
                key={x.title}
                type="button"
                className="chip uc"
                style={{ '--uc': c, '--uc-ink': textOn(c) } as CSSProperties}
                aria-pressed={i === index}
                onClick={() => setIndex(i)}
                title={x.title}
              >
                Modelo {letter(i)}
              </button>
            )
          })}
        </div>
        <label className="chk">
          <input type="checkbox" checked={mark} onChange={(e) => setMark(e.target.checked)} /> Redemittel markieren
        </label>
      </div>
      <div className="model" style={style}>
        <div>
          <div className="assignment">
            <span className="tag">{m.title}</span>
            <p>
              <b>Aufgabe:</b> <span lang="es">{m.task}</span>
              {m.points && <span lang="es"> Tienes que:</span>}
            </p>
            {m.points && (
              <ul lang="es">
                {m.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            )}
            {t.words && (
              <p className="num" lang="es">
                Escribe unas {Math.round((t.words[0] + t.words[1]) / 2)} palabras.
              </p>
            )}
          </div>
          {m.chart ? (
            <Chart chart={m.chart} />
          ) : (
            charts && (
              <p className="lead">Ohne Statistik: Absatz 2 erklärt die Begriffe, statt eine Grafik zu beschreiben.</p>
            )
          )}
        </div>
        <div className="paper" lang="es">
          {m.head?.map((h) => (
            <p className="meta" key={h}>
              {h}
            </p>
          ))}
          {m.body.map(([h, text], i) => (
            <div key={i}>
              {h && <p className="h">{h}</p>}
              <p>
                <Marked text={text} phrases={t.highlight ?? []} on={mark} />
              </p>
            </div>
          ))}
          <p className="gram" lang="de">
            {m.grammar && `Grammatik im Text: ${m.grammar} · `}
            {words} Wörter
          </p>
        </div>
      </div>
    </div>
  )
}
