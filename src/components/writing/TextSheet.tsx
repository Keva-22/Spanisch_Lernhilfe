import { useState } from 'react'
import type { TextType } from '../../content/types.ts'
import { copyText } from '../../lib/toast.ts'
import { Rich } from '../Rich.tsx'

/** Aufbau der Textsorte: antippbare Teile, daneben Tipp und Redemittel zum Kopieren */
export default function TextSheet({ t }: { t: TextType }) {
  const [variant, setVariant] = useState(false)
  const parts = variant && t.variant ? t.variant.structure : t.structure
  const [index, setIndex] = useState(Math.min(2, parts.length - 1))
  const i = Math.min(index, parts.length - 1)
  const part = parts[i]
  const hasHead = ['Kopf', 'Titel'].includes(parts[0]?.part)
  const number = (k: number) => (hasHead ? k : k + 1)
  const header = t.checks?.find((c) => c.type === 'header')
  const headings = t.checks?.some((c) => c.type === 'headings')

  return (
    <div className="rep">
      <div>
        <h2>So ist ein{t.title.startsWith('E-Mail') ? 'e' : ''} {t.title} aufgebaut</h2>
        <p className="lead">
          <Rich text={t.description} />
          {t.words &&
            !/Wörter/.test(t.description) &&
            ` Etwa ${Math.round((t.words[0] + t.words[1]) / 2)} Wörter (${t.words[0]}–${t.words[1]}).`}{' '}
          Tippe auf
          einen Teil für die passenden Redemittel.
        </p>
        {t.variant && (
          <div className="seg" role="group" aria-label={`Art: ${t.title}`}>
            <button type="button" className="chip" aria-pressed={!variant} onClick={() => setVariant(false)}>
              {t.variant.mainLabel}
            </button>
            <button type="button" className="chip" aria-pressed={variant} onClick={() => setVariant(true)}>
              {t.variant.label}
            </button>
          </div>
        )}
        <div className="sheet">
          {header?.type === 'header' && (
            <div className="hdr" lang="es">
              {header.fields.map((f) => (
                <span key={f}>{f === 'Autor' ? 'Autor/-a' : f}: …</span>
              ))}
            </div>
          )}
          {parts.map((p, k) => (
            <button
              key={p.part}
              type="button"
              className={`part p${k % 6}${k === i ? ' on' : ''}`}
              aria-pressed={k === i}
              onClick={() => setIndex(k)}
            >
              <b>
                {number(k) > 0 && `${number(k)} · `}
                {p.part}
              </b>
              {p.goal && <span>{p.goal}</span>}
            </button>
          ))}
        </div>
      </div>
      <div className="box partbox" aria-live="polite">
        <span className={`tag p${i % 6}`}>{number(i) > 0 ? `Absatz ${number(i)}` : parts[0].part}</span>
        <h3>{part.part}</h3>
        <p>
          <Rich text={part.tip} />
        </p>
        <div className="rm">
          {part.phrases.map((ph) => (
            <button key={ph.es} type="button" onClick={() => copyText(ph.es.replace(/\s*\/\s*/g, ' / '))}>
              <span className="pair">
                <span lang="es">{ph.es}</span>
                <span className="de">{ph.de}</span>
              </span>
              <small>kopieren</small>
            </button>
          ))}
        </div>
        {headings && (
          <p className="keys left">Jeder Absatz bekommt eine Zwischenüberschrift; danach eine Zeile frei lassen.</p>
        )}
      </div>
    </div>
  )
}
