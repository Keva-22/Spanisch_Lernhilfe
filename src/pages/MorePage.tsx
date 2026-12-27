import { Link } from 'react-router-dom'
import { textTypes, units, unitsOfArea } from '../content/index.ts'
import { verbs } from '../content/verbs.ts'

const LINKS = [
  { to: '/search', title: 'Suche', text: 'Einheiten, Vokabeln aller Bände und Textsorten durchsuchen' },
  { to: '/tenses', title: 'Zeitenübersicht', text: 'Alle Zeiten auf einen Blick: Bildung, Verwendung, Signalwörter' },
  { to: '/verbs', title: 'Verbtabellen', text: `${verbs.length} Verben in allen Zeiten, zum Ausdrucken` },
  {
    to: '/mistakes',
    title: 'Typische Fehler',
    text: `${unitsOfArea('mistakes').length} Einheiten: was Deutschsprachige oft falsch machen`,
  },
  { to: '/mix', title: 'Mix-Test', text: 'Gemischte Aufgaben aus mehreren Einheiten oder Unidades' },
  { to: '/progress', title: 'Fortschritt', text: 'Vokabeln je Band, Übungen und Mini-Tests' },
  { to: '/text-types', title: 'Textsorten', text: `${textTypes.length} Textsorten mit Checkliste – druckbar` },
]

export default function MorePage() {
  return (
    <section className="more-tab">
      <h2 className="sr-only">Mehr</h2>
      <p className="lead">
        Nachschlagen und wiederholen: {units.length} fertige Grammatik-Einheiten, Verbtabellen, Fehler-Training.
      </p>
      <ul className="menu">
        {LINKS.map((l) => (
          <li key={l.to}>
            <Link to={l.to}>
              <b>{l.title}</b>
              <span>{l.text}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
