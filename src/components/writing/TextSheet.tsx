import { useState } from 'react'
import type { TextType } from '../../content/types.ts'
import { Rich } from '../Rich.tsx'
import Phrases from './Phrases.tsx'

/** Aufbau der Textsorte: antippbare Teile, daneben Tipp und Redemittel zum Kopieren */
export default function TextSheet({ t }: { t: TextType }) {
  const [variant, setVariant] = useState(false)
  const parts = variant && t.variant ? t.variant.structure : t.structure
  const [index, setIndex] = useState(Math.min(2, parts.length - 1))
  const i = Math.min(index, parts.length - 1)
  const part = parts[i]
  const hasHead = ['Kopf', 'Titel'].includes(parts[0]?.part)
  const number = (k: number) => (hasHead ? k : k + 1)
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
          <div className="segmented variant" role="group" aria-label={`Art: ${t.title}`}>
            <button type="button" aria-pressed={!variant} onClick={() => setVariant(false)}>
              {t.variant.mainLabel}
            </button>
            <button type="button" aria-pressed={variant} onClick={() => setVariant(true)}>
              {t.variant.label}
            </button>
          </div>
        )}
        <ol className="ruled sheet">
          {parts.map((p, k) => (
            <li key={p.part} data-no={number(k) || undefined}>
              <button type="button" aria-pressed={k === i} onClick={() => setIndex(k)}>
                <b>{p.part}</b>
                {p.goal && <span>{p.goal}</span>}
              </button>
            </li>
          ))}
        </ol>
      </div>
      <div className="box partbox" aria-live="polite">
        <h3>
          {number(i) > 0 && `Absatz ${number(i)}: `}
          {part.part}
        </h3>
        <p>
          <Rich text={part.tip} links />
        </p>
        <Phrases items={part.phrases} />
        {headings && (
          <p className="keys left">Jeder Absatz bekommt eine Zwischenüberschrift; danach eine Zeile frei lassen.</p>
        )}
      </div>
    </div>
  )
}
