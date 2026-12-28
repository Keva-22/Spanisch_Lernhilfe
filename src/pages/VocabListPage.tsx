import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import SpeakButton from '../components/SpeakButton.tsx'
import { getVocabField } from '../content/index.ts'
import { getGrade, posLabels } from '../content/meta.ts'
import { spread } from '../lib/media.ts'
import { speakable } from '../lib/vocab.ts'
import NotFoundPage from './NotFoundPage.tsx'

type Hidden = 'none' | 'es' | 'de'

export default function VocabListPage() {
  const { id = '' } = useParams()
  const field = getVocabField(id)
  const [hidden, setHidden] = useState<Hidden>('none')
  const [revealed, setRevealed] = useState<Set<string>>(new Set())
  if (!field) return <NotFoundPage />

  const toggle = (side: 'es' | 'de') => {
    setHidden((h) => (h === side ? 'none' : side))
    setRevealed(new Set())
  }
  const reveal = (key: string) => setRevealed((r) => new Set(r).add(key))
  const covered = (side: 'es' | 'de', es: string) => hidden === side && !revealed.has(es)

  return (
    <div className="page vocab-page">
      <p className="crumbs no-print">
        <Link to="/">Vokabeln</Link> › {field.title}
      </p>
      <h1>{field.title}</h1>
      <p className="lead">
        {getGrade(field.grade)?.title} ({field.cefr}), {field.words.length} Wörter
      </p>

      <div className="toolbar no-print">
        <button type="button" className="chip" aria-pressed={hidden === 'es'} onClick={() => toggle('es')}>
          Spanisch abdecken
        </button>
        <button type="button" className="chip" aria-pressed={hidden === 'de'} onClick={() => toggle('de')}>
          Deutsch abdecken
        </button>
        <button type="button" className="btn small" onClick={() => window.print()}>
          Drucken
        </button>
      </div>
      <p className="links no-print">
        <Link to={`/vocab/${field.id}/cards`}>Mit Karteikarten üben</Link>
        <Link to={`/vocab/${field.id}/type`}>Durch Tippen üben</Link>
      </p>
      {hidden !== 'none' && (
        <p className="lead no-print">Tippe auf ein abgedecktes Feld, um es aufzudecken. Beim Drucken bleibt es leer.</p>
      )}

      <div className="table-wrap">
        {/* Am großen Monitor stehen die Wörter in zwei Spalten (Zeilen als Raster), darum die Rollen für Vorleseprogramme */}
        <table className="vocab-table" role="table">
          <thead role="rowgroup">
            <tr role="row">
              <th role="columnheader">
                <span className="sr-only">Vorlesen</span>
              </th>
              <th role="columnheader">Spanisch</th>
              <th role="columnheader">Deutsch</th>
              <th role="columnheader" className="col-pos">
                Wortart
              </th>
            </tr>
          </thead>
          <tbody role="rowgroup" className="spread" style={spread(field.words.length)}>
            {field.words.map((w) => (
              <tr key={w.es} role="row">
                <td role="cell">
                  <SpeakButton text={speakable(w.es)} />
                </td>
                <td role="cell" lang="es">
                  {covered('es', w.es) ? (
                    <button type="button" className="cover" onClick={() => reveal(w.es)} aria-label="Aufdecken">
                      ?
                    </button>
                  ) : (
                    <>
                      <span className="es">{w.es}</span>
                      {w.example && <span className="example">{w.example.es}</span>}
                    </>
                  )}
                </td>
                <td role="cell">
                  {covered('de', w.es) ? (
                    <button type="button" className="cover" onClick={() => reveal(w.es)} aria-label="Aufdecken">
                      ?
                    </button>
                  ) : (
                    <>
                      {w.de}
                      {w.example && <span className="example">{w.example.de}</span>}
                    </>
                  )}
                </td>
                <td role="cell" className="col-pos mute">
                  {posLabels[w.pos]}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
