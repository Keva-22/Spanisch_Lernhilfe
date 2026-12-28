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
      <h1>Suche</h1>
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
      <div className="results">
        {results.units.length > 0 && (
          <div className="grp">
            <h2>Grammatik ({results.units.length})</h2>
            <UnitList units={results.units} showArea />
          </div>
        )}
        {results.words.length > 0 && (
          <div className="grp">
            <h2>Vokabeln ({results.words.length >= 40 ? '40+' : results.words.length})</h2>
            <ul className="hits">
              {results.words.map((w) => (
                <li key={`${w.unit}|${w.es}`}>
                  <span className="es" lang="es">
                    {w.es}
                  </span>
                  <span>{w.de}</span>
                  <Link to={`/?u=${w.unit}`}>{w.where}</Link>
                </li>
              ))}
            </ul>
          </div>
        )}
        {results.textTypes.length > 0 && (
          <div className="grp">
            <h2>Textsorten</h2>
            <p className="links">
              {results.textTypes.map((t) => (
                <Link key={t.id} to={`/writing/${t.id}`}>
                  {t.title}
                </Link>
              ))}
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
