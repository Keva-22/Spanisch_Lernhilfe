import { useState } from 'react'
import { getBookUnit } from '../../content/index.ts'
import type { ModelText, TextType } from '../../content/types.ts'
import { countWords, markPhrases } from '../../lib/writing.ts'
import { Rich } from '../Rich.tsx'
import UnitChips from '../UnitChips.tsx'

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
  const words = countWords(m.body.map((b) => b[1]).join(' '))
  const charts = models.some((x) => x.chart)

  return (
    <div className="sec">
      <h2>Mustertexte</h2>
      <UnitChips
        label="Mustertext wählen"
        options={models.map((x, i) => ({
          id: x.title,
          label: x.title,
          short: `Modelo ${letter(i)}`,
          color: x.unit && getBookUnit(x.unit)?.color,
        }))}
        value={m.title}
        onChange={(id) => setIndex(models.findIndex((x) => x.title === id))}
      />
      <div className="model">
        <div>
          <div className="assignment">
            <h3 lang="es">{m.title}</h3>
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
              <p lang="es">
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
        <div>
          <label className="chk">
            <input type="checkbox" checked={mark} onChange={(e) => setMark(e.target.checked)} /> Redemittel markieren
          </label>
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
              {m.grammar && (
                <>
                  Grammatik im Text: <Rich text={m.grammar} links />.{' '}
                </>
              )}
              {words} Wörter.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
