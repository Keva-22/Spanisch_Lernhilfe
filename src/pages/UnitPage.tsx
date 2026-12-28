import { useState, type CSSProperties } from 'react'
import { Link, NavLink, useParams, useSearchParams } from 'react-router-dom'
import ExerciseView from '../components/ExerciseView.tsx'
import { Blocks, Rich } from '../components/Rich.tsx'
import SpeakButton from '../components/SpeakButton.tsx'
import TestRunner from '../components/TestRunner.tsx'
import { bookUnitsOfUnit, getUnit, themeOfUnit, unitNumber } from '../content/index.ts'
import { getBook, levels } from '../content/meta.ts'
import type { Level, Unit } from '../content/types.ts'
import { markColor } from '../lib/color.ts'
import { printOnly } from '../lib/print.ts'
import { recordTest, useProgress } from '../lib/progress.ts'
import { defaultInstruction } from '../lib/tasks.ts'
import NotFoundPage from './NotFoundPage.tsx'

type Tab = 'overview' | 'exercises' | 'test'

export default function UnitPage({ tab }: { tab: Tab }) {
  const { id = '' } = useParams()
  const unit = getUnit(id)
  if (!unit) return <NotFoundPage />
  return <UnitView key={unit.id} unit={unit} tab={tab} />
}

function UnitView({ unit, tab }: { unit: Unit; tab: Tab }) {
  const theme = themeOfUnit(unit.id)
  return (
    <div className="page unit-page">
      <p className="crumbs no-print">
        <Link to="/grammar">Grammatik</Link> › {theme?.title}
      </p>
      <header className="unit-head mark-band" style={markColor(theme)}>
        <h1>
          <span className="num">{unitNumber(unit)}</span> {unit.title}
        </h1>
        {tab === 'overview' && (
          <p>
            <Rich text={unit.subtitle} />
          </p>
        )}
      </header>

      <nav className="subtabs no-print" aria-label="Teile der Einheit">
        <NavLink to={`/unit/${unit.id}`} end>
          Erklärung
        </NavLink>
        <NavLink to={`/unit/${unit.id}/exercises`}>Übungen</NavLink>
        {unit.test && unit.test.length > 0 && <NavLink to={`/unit/${unit.id}/test`}>Mini-Test</NavLink>}
      </nav>

      {tab === 'overview' && <Overview unit={unit} />}
      {tab === 'exercises' && <Exercises unit={unit} />}
      {tab === 'test' && <MiniTest unit={unit} />}
    </div>
  )
}

const matches = (query: string) => window.matchMedia(query).matches
const scrollTo = (id: string) =>
  document
    .getElementById(id)
    ?.scrollIntoView({ behavior: matches('(prefers-reduced-motion: reduce)') ? 'auto' : 'smooth', block: 'start' })

/** Inhaltsverzeichnis und Angaben zum Buch: am Laptop rechts neben dem Text, sonst eingeklappt darüber */
function UnitAside({ unit }: { unit: Unit }) {
  const [wide] = useState(() => matches('(min-width: 1100px)'))
  const bookUnits = bookUnitsOfUnit(unit.id)
  const prerequisites = unit.prerequisites.map((p) => getUnit(p)).filter((u): u is Unit => !!u)
  const sections = [
    ['summary', 'Auf einen Blick'],
    ...unit.explanation.map((s, i) => [`section-${i}`, s.title]),
    ['examples', 'Beispiele'],
  ]
  return (
    <aside className="unit-aside no-print">
      <details open={wide}>
        <summary>Inhalt</summary>
        <nav className="toc" aria-label="Inhalt">
          {sections.map(([id, title]) => (
            <button key={id} type="button" onClick={() => scrollTo(id)}>
              <Rich text={title} />
            </button>
          ))}
        </nav>
      </details>
      <details>
        <summary>{prerequisites.length > 0 ? 'Im Buch und Voraussetzungen' : 'Im Buch'}</summary>
        <dl>
          <dt>Niveau</dt>
          <dd>{unit.cefr}</dd>
          <dt>Im Buch</dt>
          <dd className="links">
            {bookUnits.map((b) => (
              <Link key={b.id} to={`/grammar?u=${b.id}&t=${unit.id}`}>
                <i className="dot" style={{ '--uc': b.color } as CSSProperties} />
                {getBook(b.book)?.short} {b.label}
              </Link>
            ))}
          </dd>
          {prerequisites.length > 0 && (
            <>
              <dt>Vorher können</dt>
              <dd className="links">
                {prerequisites.map((p) => (
                  <Link key={p.id} to={`/unit/${p.id}`}>
                    {unitNumber(p)} {p.title}
                  </Link>
                ))}
              </dd>
            </>
          )}
        </dl>
      </details>
    </aside>
  )
}

function Overview({ unit }: { unit: Unit }) {
  return (
    <div className="overview">
      <UnitAside unit={unit} />
      <div className="overview-card">
        <section className="summary-card" id="summary">
          <div className="summary-head">
            <h2>
              Auf einen Blick<span className="print-title">: {unit.title}</span>
            </h2>
            <button type="button" className="btn small no-print" onClick={() => printOnly('summary')}>
              Drucken
            </button>
          </div>
          <Blocks blocks={unit.summary} />
        </section>
      </div>

      <div className="overview-text">
        {unit.explanation.map((section, i) => (
          <section key={section.title} className="explanation" id={`section-${i}`}>
            <h2>
              <Rich text={section.title} />
            </h2>
            <Blocks blocks={section.blocks} />
          </section>
        ))}

        <section className="explanation" id="examples">
          <h2>Beispiele</h2>
          <ul className="ruled example-list">
            {unit.examples.map((ex) => (
              <li key={ex.es}>
                <SpeakButton text={ex.es} />
                <span className="es" lang="es">
                  {ex.es}
                </span>
                <span className="de">{ex.de}</span>
              </li>
            ))}
          </ul>
        </section>

        <p className="next-step no-print">
          <Link to={`/unit/${unit.id}/exercises`} className="btn btn-primary">
            Weiter zu den Übungen
          </Link>
        </p>
      </div>
    </div>
  )
}

function Exercises({ unit }: { unit: Unit }) {
  const [params, setParams] = useSearchParams()
  const available = levels.filter((l) => unit.exercises.some((e) => e.level === l.id))
  const requested = params.get('level') as Level | null
  const level = available.find((l) => l.id === requested)?.id ?? available[0]?.id
  const progress = useProgress()
  const list = unit.exercises.filter((e) => e.level === level)

  return (
    <>
      <div className="segmented level-switch no-print" role="tablist" aria-label="Schwierigkeit">
        {available.map((l) => {
          const all = unit.exercises.filter((e) => e.level === l.id)
          const done = all.filter((e) => progress.exercises[e.id]).length
          return (
            <button
              key={l.id}
              type="button"
              role="tab"
              aria-selected={l.id === level}
              onClick={() => setParams({ level: l.id }, { replace: true })}
            >
              {l.title}{' '}
              <span className="num">
                {done}/{all.length}
              </span>
            </button>
          )
        })}
      </div>
      {list.map((exercise) => (
        <ExerciseView key={exercise.id} exercise={exercise} number={unit.exercises.indexOf(exercise) + 1} />
      ))}
      {unit.test && unit.test.length > 0 && (
        <p className="next-step no-print">
          <Link to={`/unit/${unit.id}/test`} className="btn btn-primary">
            Zum Mini-Test
          </Link>
        </p>
      )}
    </>
  )
}

function MiniTest({ unit }: { unit: Unit }) {
  const progress = useProgress()
  const saved = progress.tests[unit.id]
  if (!unit.test || unit.test.length === 0) return <p className="muted">Diese Einheit hat keinen Mini-Test.</p>
  const items = unit.test.map((task, i) => ({
    key: `${unit.id}-test-${i}`,
    task,
    instruction: task.instruction ?? defaultInstruction[task.type],
  }))
  return (
    <>
      <p className="muted">
        {items.length} gemischte Aufgaben, je 1 Punkt.
        {saved && ` Dein bestes Ergebnis: ${saved.best}/${saved.max} Punkte.`}
      </p>
      <TestRunner items={items} onFinish={(points, max) => recordTest(unit.id, points, max)} />
    </>
  )
}
