import { useState, type CSSProperties } from 'react'
import { normalize, stripAccents } from '../../lib/answer.ts'
import { useProgress } from '../../lib/progress.ts'
import type { VocabItem } from '../../lib/vocab.ts'

/** Liste zum Abdecken: Spalte verdecken, Feld antippen zum Aufdecken, drucken */
export default function VocabList({ pool }: { pool: VocabItem[] }) {
  const progress = useProgress()
  const [query, setQuery] = useState('')
  const [hide, setHide] = useState<'' | 'es' | 'de'>('')
  const [shown, setShown] = useState<Set<string>>(new Set())
  const q = stripAccents(normalize(query))
  const rows = pool.filter(
    (w) => !q || stripAccents(normalize(w.es)).includes(q) || stripAccents(normalize(w.de)).includes(q),
  )
  const toggle = (side: 'es' | 'de') => {
    setHide((h) => (h === side ? '' : side))
    setShown(new Set())
  }
  const cell = (w: VocabItem, side: 'es' | 'de') => {
    const hidden = hide === side && !shown.has(w.key)
    return (
      <td
        role="cell"
        className={(w.passive ? 'pas ' : '') + (hidden ? 'hid' : '')}
        lang={side}
        onClick={hidden ? () => setShown((s) => new Set(s).add(w.key)) : undefined}
      >
        {w[side]}
      </td>
    )
  }
  return (
    <div className="vlist">
      <div className="row no-print">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Wort suchen"
          aria-label="Vokabeln durchsuchen"
          className="grow"
        />
        <button type="button" className="btn small" onClick={() => window.print()}>
          Drucken
        </button>
        <button type="button" className="chip" aria-pressed={hide === 'es'} onClick={() => toggle('es')}>
          Spanisch abdecken
        </button>
        <button type="button" className="chip" aria-pressed={hide === 'de'} onClick={() => toggle('de')}>
          Deutsch abdecken
        </button>
      </div>
      <p className="keys left no-print">
        Abgedeckte Felder: antippen zum Aufdecken. <span className="num">{rows.length} Wörter</span>
      </p>
      {/* Am Handy stehen die Angaben unter dem Wort (Zeile als Raster), darum die Rollen für Vorleseprogramme */}
      <table className="vt" role="table">
        <thead>
          <tr role="row">
            <th role="columnheader">Español</th>
            <th role="columnheader">Deutsch</th>
            <th role="columnheader">Teil</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((w) => (
            <tr key={w.key} role="row">
              {cell(w, 'es')}
              {cell(w, 'de')}
              <td role="cell" className="mute">
                <span className="dot" style={{ '--uc': w.color } as CSSProperties} />
                {w.label}
                {progress.words[w.key] === 2 && <i className="icon yes" role="img" aria-label="gewusst" />}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
