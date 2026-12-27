import { Link } from 'react-router-dom'
import Marker from '../components/grammar/Marker.tsx'
import { Rich } from '../components/Rich.tsx'
import SpeakButton from '../components/SpeakButton.tsx'
import { getUnit, unitNumber } from '../content/index.ts'
import { tenseGroups, tenses } from '../content/tenses.ts'
import type { Unit } from '../content/types.ts'

export default function TensesPage() {
  return (
    <div className="page">
      <p className="crumbs">
        <Link to="/grammar?v=verbs">Grammatik</Link> › Zeitenübersicht
      </p>
      <h1>Zeitenübersicht</h1>
      <p className="lead">Alle Zeiten auf einem Zeitstrahl – mit Bildung, Beispiel und Link zur Einheit.</p>

      <div className="tense-groups">
        {tenseGroups.map((group) => (
          <section key={group.id} className={`tense-group tense-${group.id}`}>
            <h2>{group.title}</h2>
            {tenses
              .filter((t) => t.group === group.id)
              .map((t) => {
                const linked = t.units.map((id) => getUnit(id)).filter((u): u is Unit => !!u)
                return (
                  <article key={t.id} className="tense-card">
                    <h3 lang="es">
                      <Marker unit={t.units[0]}>{t.name}</Marker>
                    </h3>
                    <p>{t.use}</p>
                    <ul className="ruled example-list">
                      <li>
                        <SpeakButton text={t.example.es} />
                        <span className="es" lang="es">
                          {t.example.es}
                        </span>
                        <span className="de">{t.example.de}</span>
                      </li>
                    </ul>
                    <p>
                      <strong>Bildung:</strong>{' '}
                      <span lang="es">
                        <Rich text={t.formation} />
                      </span>
                    </p>
                    {t.signals && (
                      <p>
                        <strong>Signalwörter:</strong> <em lang="es">{t.signals}</em>
                      </p>
                    )}
                    {linked.length > 0 ? (
                      linked.map((u) => (
                        <Link key={u.id} to={`/unit/${u.id}`} className="linkish unit-link">
                          {unitNumber(u)} {u.title}
                        </Link>
                      ))
                    ) : (
                      <p className="mute">Einheit folgt</p>
                    )}
                  </article>
                )
              })}
          </section>
        ))}
      </div>
    </div>
  )
}
