import { Link } from 'react-router-dom'
import { getUnit, unitNumber } from '../../content/index.ts'
import type { BookUnit, Unit } from '../../content/types.ts'
import { unitColors } from '../../lib/color.ts'
import { splitTopic, topicLink } from '../../lib/grammar.ts'
import { choiceTasks } from '../../lib/tasks.ts'
import { Blocks, Rich } from '../Rich.tsx'
import QuickQuiz from './QuickQuiz.tsx'

function Summary({ unit }: { unit: Unit }) {
  return (
    <>
      <Blocks blocks={unit.summary} />
      <div className="row">
        <Link className="btn small" to={`/unit/${unit.id}`}>
          Erklärung
        </Link>
        <Link className="btn small" to={`/unit/${unit.id}/exercises`}>
          Übungen
        </Link>
        {unit.test && (
          <Link className="btn small" to={`/unit/${unit.id}/test`}>
            Mini-Test
          </Link>
        )}
      </div>
    </>
  )
}

/** Ein Grammatik-Thema der Unidad: „Auf einen Blick“ (mehrere Einheiten zum Aufklappen) und Schnell-Quiz */
export default function Topic({ bu, index }: { bu: BookUnit; index: number }) {
  const g = bu.grammar[index]
  const { kind, name } = splitTopic(g.label)
  const written = g.units.map(getUnit).filter((u): u is Unit => !!u)
  const tasks = choiceTasks(written)
  const next = bu.grammar[index + 1]
  return (
    <>
      <p className="crumbs no-print">
        <Link to="/grammar">Grammatik</Link> › {bu.label}
      </p>
      <header className="topic-head unit-band" style={unitColors(bu.color)}>
        <span className="unit-tab">{bu.short}</span>
        <h2>
          <Rich text={name} />
          {kind && <small>{kind}</small>}
        </h2>
      </header>
      <div className="topic">
        <div className="expl">
          {written.length === 0 && (
            <>
              <h3>Noch in Arbeit</h3>
              <p className="lead">
                Die Einheit zu diesem Thema kommt noch. Bis dahin helfen Konjugations-Trainer und Verbtabelle unter{' '}
                <Link to="/grammar?v=verbs">Verben</Link>.
              </p>
            </>
          )}
          {written.length === 1 && <Summary unit={written[0]} />}
          {written.length > 1 &&
            written.map((u, i) => (
              <details key={u.id} className="topic-unit" open={i === 0}>
                <summary>
                  <h3>
                    <span className="num">{unitNumber(u)}</span> {u.title}
                  </h3>
                </summary>
                <Summary unit={u} />
              </details>
            ))}
          {written.length > 0 && written.length < g.units.length && (
            <p className="mute small">Ein Teil dieses Themas ist noch in Arbeit.</p>
          )}
        </div>
        {tasks.length > 0 && <QuickQuiz id={g.units.join('+')} tasks={tasks} />}
      </div>
      {next && (
        <p className="links no-print">
          <Link to={topicLink(bu, index + 1)}>
            <span>
              Nächstes Thema: <Rich text={splitTopic(next.label).name} />
            </span>
          </Link>
        </p>
      )}
    </>
  )
}
