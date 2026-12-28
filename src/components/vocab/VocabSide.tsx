import { useState, type CSSProperties, type FormEvent } from 'react'
import { addOwnWord, removeOwnWord, resetWords, useProgress } from '../../lib/progress.ts'
import type { ChipOption } from '../UnitChips.tsx'
import { toast } from '../../lib/toast.ts'
import type { VocabItem } from '../../lib/vocab.ts'

/** „Gewusst“ je Unidad, Zurücksetzen */
export function KnownBox({
  units,
  items,
  onSelect,
}: {
  units: ChipOption[]
  items: VocabItem[]
  onSelect: (id: string) => void
}) {
  const progress = useProgress()
  const [armed, setArmed] = useState(false)
  const unsure = items.filter((w) => progress.words[w.key] === 1).length

  const reset = () => {
    if (!armed) {
      setArmed(true)
      setTimeout(() => setArmed(false), 4000)
      return
    }
    setArmed(false)
    resetWords(items.map((w) => w.key))
    toast('Fortschritt zurückgesetzt')
  }

  return (
    <div className="box">
      <h3>Gewusst</h3>
      <div className="meters">
        {units
          .filter((u) => u.id !== 'all')
          .map((u) => {
            const words = items.filter((w) => w.unit === u.id)
            if (words.length === 0) return null
            const k = words.filter((w) => progress.words[w.key] === 2).length
            return (
              <div className="meter" key={u.id}>
                <button type="button" className="linkish" title={u.short && u.label} onClick={() => onSelect(u.id)}>
                  {u.short ?? u.label}
                </button>
                <div className="bar" style={{ '--uc': u.color } as CSSProperties}>
                  <i style={{ width: `${Math.round((k / words.length) * 100)}%` }} />
                </div>
                <span className="num">
                  {k} / {words.length}
                </span>
              </div>
            )
          })}
      </div>
      <p className="keys left">{unsure} Wörter als unsicher markiert – sie kommen im Stapel zuerst.</p>
      <button type="button" className="btn small" onClick={reset}>
        {armed ? 'Wirklich zurücksetzen?' : 'Fortschritt zurücksetzen'}
      </button>
    </div>
  )
}

/** eigene Vokabeln eintragen und löschen; am großen Monitor steht der Kasten offen da */
export function OwnWords({ open }: { open: boolean }) {
  const progress = useProgress()
  const [es, setEs] = useState('')
  const [de, setDe] = useState('')

  const add = (e: FormEvent) => {
    e.preventDefault()
    if (!es.trim() || !de.trim()) {
      toast('Bitte beide Felder ausfüllen')
      return
    }
    addOwnWord(es.trim(), de.trim())
    setEs('')
    setDe('')
    toast('Hinzugefügt')
  }

  return (
    <details className="own-box" open={open}>
      <summary>Eigene Vokabeln aus dem Unterricht ({progress.own.length})</summary>
      <p className="lead small">
        Wörter aus dem Unterricht, die nicht im Buch stehen. Sie sind unter „Eigene“ (und bei „Alle“) in allen Modi
        dabei.
      </p>
      <form className="own" onSubmit={add}>
        <input
          type="text"
          value={es}
          onChange={(e) => setEs(e.target.value)}
          placeholder="Español, z. B. la tasa turística"
          aria-label="Spanisch"
          autoComplete="off"
          lang="es"
        />
        <input
          type="text"
          value={de}
          onChange={(e) => setDe(e.target.value)}
          placeholder="Deutsch, z. B. die Tourismusabgabe"
          aria-label="Deutsch"
          autoComplete="off"
        />
        <button className="btn dark" type="submit">
          Hinzufügen
        </button>
      </form>
      <ul className="clean own">
        {progress.own.map((o) => (
          <li key={o.id}>
            <span>
              <span className="es" lang="es">
                {o.es}
              </span>{' '}
              · {o.de}
            </span>
            <button type="button" className="btn small" onClick={() => removeOwnWord(o.id)} aria-label={`${o.es} löschen`}>
              Löschen
            </button>
          </li>
        ))}
      </ul>
    </details>
  )
}
