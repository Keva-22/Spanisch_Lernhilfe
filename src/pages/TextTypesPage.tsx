import { Link } from 'react-router-dom'
import { Rich } from '../components/Rich.tsx'
import { textTypes } from '../content/index.ts'
import { getGrade } from '../content/meta.ts'

export default function TextTypesPage() {
  return (
    <div className="page">
      <p className="crumbs">
        <Link to="/more">Mehr</Link> › Textsorten
      </p>
      <h1>Textsorten und Redemittel</h1>
      <p className="lead">
        Aufbau, Redemittel und ein Musterbeispiel für die Schreibaufgaben bei Schularbeiten und der B1-Matura.
      </p>
      {textTypes.length === 0 && <p className="muted">Hier kommen bald Textsorten dazu.</p>}
      <ul className="menu">
        {textTypes.map((t) => (
          <li key={t.id}>
            <Link to={`/writing/${t.id}`}>
              <b>{t.title}</b>
              <span>
                Ab {getGrade(t.grade)?.title}, {t.cefr}. <Rich text={t.description} />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
