import { Link } from 'react-router-dom'
import UnitList from '../components/UnitList.tsx'
import { unitsOfArea } from '../content/index.ts'

export default function MistakesPage() {
  return (
    <section>
      <p className="crumbs no-print">
        <Link to="/more">Mehr</Link> › Typische Fehler
      </p>
      <h2>Typische Fehler</h2>
      <p className="lead">
        Was Deutschsprachige im Spanischen oft falsch machen – jeweils mit kurzer Erklärung und Übungen. Ideal vor der
        Schularbeit: eigenen Text danach durchsuchen.
      </p>
      <UnitList units={unitsOfArea('mistakes')} />
    </section>
  )
}
