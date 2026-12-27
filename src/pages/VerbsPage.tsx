import { Link } from 'react-router-dom'
import { verbs } from '../content/verbs.ts'

const VerbList = ({ list }: { list: typeof verbs }) => (
  <ul className="menu verb-menu">
    {list.map((v) => (
      <li key={v.inf}>
        <Link to={`/verbs/${v.inf}`}>
          <b className="es" lang="es">
            {v.inf}
          </b>
          <span>{v.de}</span>
        </Link>
      </li>
    ))}
  </ul>
)

export default function VerbsPage() {
  const regular = verbs.filter((v) => v.regular)
  const irregular = verbs.filter((v) => !v.regular)
  return (
    <div className="page">
      <p className="crumbs">
        <Link to="/more">Mehr</Link> › Verbtabellen
      </p>
      <h1>Verbtabellen</h1>
      <p className="lead">
        Alle Formen in den Zeiten der 5.–7. Klasse. Zum Üben: <Link to="/verb-drill">Verb-Drill</Link>.
      </p>
      <section className="grp">
        <h2>Regelmäßige Musterverben</h2>
        <VerbList list={regular} />
      </section>
      <section className="grp">
        <h2>Wichtige unregelmäßige Verben</h2>
        <VerbList list={irregular} />
      </section>
    </div>
  )
}
