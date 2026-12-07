import { useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import UnitList from '../components/UnitList.tsx'
import { search } from '../lib/search.ts'

export default function SearchPage() {
  const [params, setParams] = useSearchParams()
  const query = params.get('q') ?? ''
  const results = useMemo(() => search(query), [query])
  const empty = query.trim().length >= 2 && !results.units.length && !results.words.length && !results.textTypes.length

  return (
    <section>
      <p className="crumbs no-print">
        <Link to="/more">Mehr</Link> › Suche
      </p>
      <h2>Suche</h2>
      <label className="search">
        <span className="sr-only">Suchbegriff</span>
        <input
          type="search"
          value={query}
          autoFocus
          placeholder="z. B. subjuntivo, la vivienda, Wohnung …"
          onChange={(e) => setParams(e.target.value ? { q: e.target.value } : {}, { replace: true })}
        />
      </label>
      {query.trim().length > 0 && query.trim().length < 2 && <p className="mute">Mindestens 2 Zeichen eingeben.</p>}
      {empty && <p className="mute">Nichts gefunden.</p>}
      {results.units.length > 0 && (
        <div className="sec">
          <h3>Grammatik ({results.units.length})</h3>
          <UnitList units={results.units} showArea />
        </div>
      )}
      {results.words.length > 0 && (
        <div className="sec">
          <h3>Vokabeln ({results.words.length >= 40 ? '40+' : results.words.length})</h3>
          <div className="scroll">
            <table className="vt">
              <tbody>
                {results.words.map((w) => (
                  <tr key={`${w.unit}|${w.es}`}>
                    <td lang="es">
                      <b>{w.es}</b>
                    </td>
                    <td>{w.de}</td>
                    <td>
                      <Link to={`/?u=${w.unit}`} className="mute small">
                        {w.where}
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
      {results.textTypes.length > 0 && (
        <div className="sec">
          <h3>Textsorten</h3>
          <ul>
            {results.textTypes.map((t) => (
              <li key={t.id}>
                <Link to={`/writing/${t.id}`}>{t.title}</Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}
