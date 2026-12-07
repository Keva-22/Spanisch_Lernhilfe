import { useEffect, useState, type CSSProperties } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import ConjugationTrainer from '../components/grammar/ConjugationTrainer.tsx'
import QuickQuiz from '../components/grammar/QuickQuiz.tsx'
import VerbTable from '../components/grammar/VerbTable.tsx'
import { Blocks } from '../components/Rich.tsx'
import UnitChips from '../components/UnitChips.tsx'
import UnitList from '../components/UnitList.tsx'
import { getBookUnit, getUnit, unitNumber, units, unitsOfArea } from '../content/index.ts'
import { areas } from '../content/meta.ts'
import type { BookUnit, Unit } from '../content/types.ts'
import { textOn } from '../lib/color.ts'
import { choiceTasks } from '../lib/tasks.ts'
import { currentUnit, selectUnit, useSettings } from '../lib/settings.ts'
import { applyUnitParam, unitOptions } from '../lib/shelf.ts'

/** Erklärung + Schnell-Quiz zu einem Grammatik-Thema der Unidad */
function Topic({ bu, index }: { bu: BookUnit; index: number }) {
  const g = bu.grammar[index]
  const written = g.units.map(getUnit).filter((u): u is Unit => !!u)
  const tasks = choiceTasks(written)
  const style = { '--uc': bu.color, '--uc-ink': textOn(bu.color) } as CSSProperties
  return (
    <div className="topic">
      <div className="expl" style={style}>
        <span className="tag">
          {bu.label} · {g.label.replace(/\*/g, '')}
        </span>
        {written.length === 0 && (
          <>
            <h3>Noch in Arbeit</h3>
            <p className="lead">
              Die Einheit zu diesem Thema kommt noch (siehe Reihenfolge im Plan). Bis dahin helfen Verbtabelle und
              Konjugations-Trainer oben.
            </p>
          </>
        )}
        {written.map((u) => (
          <section key={u.id} className="topic-unit">
            <h3>
              <span className="num">{unitNumber(u)}</span> {u.title}
            </h3>
            <p className="lead">{u.subtitle}</p>
            <Blocks blocks={u.summary} />
            <div className="row">
              <Link className="btn small" to={`/unit/${u.id}`}>
                Erklärung & Beispiele
              </Link>
              <Link className="btn small" to={`/unit/${u.id}/exercises`}>
                Übungen (3 Stufen)
              </Link>
              {u.test && (
                <Link className="btn small" to={`/unit/${u.id}/test`}>
                  Mini-Test
                </Link>
              )}
            </div>
          </section>
        ))}
        {written.length > 0 && written.length < g.units.length && (
          <p className="mute small">Ein Teil dieses Themas ist noch in Arbeit.</p>
        )}
      </div>
      {tasks.length > 0 && <QuickQuiz key={g.units.join('+')} id={g.units.join('+')} tasks={tasks} />}
    </div>
  )
}

export default function GrammarPage() {
  const settings = useSettings()
  const [params, setParams] = useSearchParams()
  const [topicUnit, setTopicUnit] = useState<string | null>(params.get('t'))

  useEffect(() => {
    if (applyUnitParam(params)) setParams({}, { replace: true })
  }, [params, setParams])

  const options = settings.shelf === 'fields' ? [] : unitOptions(settings.shelf, false)
  const bu = getBookUnit(currentUnit(settings))
  const shown = bu && bu.book === settings.shelf ? bu : undefined
  const index = shown ? Math.max(0, shown.grammar.findIndex((g) => topicUnit && g.units.includes(topicUnit))) : 0

  return (
    <section className="grammar-tab">
      <h2 className="sr-only">Grammatik</h2>
      <div className="gtop">
        <ConjugationTrainer />
        <VerbTable />
      </div>

      <h2>Grammatik der Unidad</h2>
      {options.length > 0 && (
        <UnitChips
          label="Unidad wählen"
          options={options.map((o) => (o.id === 'all' ? { ...o, label: 'Alle Einheiten' } : o))}
          value={shown ? shown.id : 'all'}
          onChange={(id) => {
            selectUnit(settings.shelf, id)
            setTopicUnit(null)
          }}
        />
      )}
      {shown ? (
        <>
          <p className="lead">
            {shown.label}: <i lang="es">{shown.title}</i> – Grammatik wie im Inhaltsverzeichnis des Buchs.
          </p>
          <div className="topics seg" role="group" aria-label="Grammatikthema">
            {shown.grammar.map((g, i) => (
              <button
                key={g.label}
                type="button"
                className="chip uc"
                style={{ '--uc': shown.color, '--uc-ink': textOn(shown.color) } as CSSProperties}
                aria-pressed={i === index}
                onClick={() => setTopicUnit(g.units[0])}
              >
                {g.label.replace(/\*/g, '')}
              </button>
            ))}
          </div>
          <Topic key={`${shown.id}-${index}`} bu={shown} index={index} />
        </>
      ) : (
        <>
          <p className="lead">
            Alle fertigen Einheiten ({units.length}), nach Bereichen. Wähle oben eine Unidad, um ihre Grammatik-Themen
            mit Schnell-Quiz zu sehen.
          </p>
          {areas.map((a) => (
            <div key={a.id} className="sec">
              <h3>{a.title}</h3>
              <UnitList units={unitsOfArea(a.id)} />
            </div>
          ))}
        </>
      )}
      <p className="keys left">
        Mehr: <Link to="/tenses">Zeitenübersicht</Link> · <Link to="/verbs">alle Verben</Link> ·{' '}
        <Link to="/mistakes">Typische Fehler</Link>
      </p>
    </section>
  )
}
