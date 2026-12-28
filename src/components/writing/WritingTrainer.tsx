import { useRef, useState } from 'react'
import type { TextType } from '../../content/types.ts'
import { useMedia, WIDE } from '../../lib/media.ts'
import { saveDraft, useProgress } from '../../lib/progress.ts'
import { copyText, toast } from '../../lib/toast.ts'
import { countWords, runChecks } from '../../lib/writing.ts'
import { insertChar } from '../../lib/input.ts'
import AccentBar from '../AccentBar.tsx'
import { Rich } from '../Rich.tsx'

/** Schreibtrainer: Wortzahl und Aufbau live prüfen, Entwurf bleibt im Browser */
export default function WritingTrainer({ t }: { t: TextType }) {
  const progress = useProgress()
  const wide = useMedia(WIDE)
  const text = progress.drafts[t.id] ?? ''
  const [armed, setArmed] = useState(false)
  const area = useRef<HTMLTextAreaElement>(null)
  const n = countWords(text)
  const [min, max] = t.words ?? [0, 0]
  const checks = runChecks(t, text)
  const set = (value: string) => saveDraft(t.id, value)

  const clear = () => {
    if (!armed) {
      setArmed(true)
      setTimeout(() => setArmed(false), 4000)
      return
    }
    setArmed(false)
    set('')
    toast('Geleert')
  }
  const insertTemplate = () => {
    if (!t.template) return
    set(text.trim() ? `${text.trimEnd()}\n\n${t.template}` : t.template)
  }

  return (
    <div className="sec">
      <h2>Schreibtrainer</h2>
      <p className="lead">
        Schreib deinen Text hier. {t.checks?.length ? 'Wortzahl und Aufbau werden live geprüft; ' : ''}der Entwurf bleibt
        in diesem Browser gespeichert.
      </p>
      <div className="writer">
        <div>
          <textarea
            ref={area}
            value={text}
            onChange={(e) => set(e.target.value)}
            aria-label={`Dein Text: ${t.title}`}
            spellCheck
            lang="es"
            placeholder={t.template ? t.template.split('\n').slice(0, 3).join('\n') : 'Escribe aquí …'}
          />
          <AccentBar onInsert={(ch) => insertChar(area.current, ch, set)} />
        </div>
        <div className="box">
          <div>
            <p className="word-count">
              <b>{n}</b> {t.words ? `von ${min}–${max} Wörtern` : 'Wörter'}
            </p>
            {t.words && (
              <div className="bar wbar">
                <i
                  className={n >= min && n <= max ? 'ok' : n > max ? 'over' : undefined}
                  style={{ width: `${Math.min(100, (n / max) * 100)}%` }}
                />
              </div>
            )}
            {checks.length > 0 && (
              <ul className="clean checks">
                {checks.map((c) => (
                  <li key={c.label}>
                    <i className={c.ok ? 'icon yes' : 'todo'} aria-hidden="true" />
                    <span className="sr-only">{c.ok ? 'erfüllt: ' : 'fehlt noch: '}</span>
                    <span>{c.label}</span>
                  </li>
                ))}
              </ul>
            )}
            <div className="row">
              {t.template && (
                <button type="button" className="btn small" onClick={insertTemplate}>
                  Vorlage einfügen
                </button>
              )}
              <button type="button" className="btn small" onClick={() => copyText(text)} disabled={!text}>
                Text kopieren
              </button>
              <button type="button" className="btn small" onClick={clear} disabled={!text}>
                {armed ? 'Wirklich leeren?' : 'Leeren'}
              </button>
            </div>
          </div>
          {t.checklist.length > 0 && (
            <details className="pre-check" open={wide}>
              <summary>Checkliste vor der Abgabe</summary>
              <ul>
                {t.checklist.map((c) => (
                  <li key={c}>
                    <Rich text={c} />
                  </li>
                ))}
              </ul>
            </details>
          )}
        </div>
      </div>
    </div>
  )
}
