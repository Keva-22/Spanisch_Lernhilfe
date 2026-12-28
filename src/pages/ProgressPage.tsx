import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { unitNumber, unitsOfBook, unitsOfGrade, vocabFields } from '../content/index.ts'
import { books, grades } from '../content/meta.ts'
import { resetProgress, useProgress } from '../lib/progress.ts'
import { knownCount, unitDone } from '../lib/stats.ts'
import { FIELD_COLOR, itemsOfBookUnit, itemsOfField, ownItems, type VocabItem } from '../lib/vocab.ts'

function Meter({ label, items, color, to }: { label: string; items: VocabItem[]; color: string; to: string }) {
  const progress = useProgress()
  if (items.length === 0) return null
  const k = knownCount(items, progress)
  return (
    <div className="meter">
      <Link to={to} className="linkish">
        {label}
      </Link>
      <div className="bar" style={{ '--uc': color } as CSSProperties}>
        <i style={{ width: `${Math.round((k / items.length) * 100)}%` }} />
      </div>
      <span className="num">
        {k} / {items.length}
      </span>
    </div>
  )
}

export default function ProgressPage() {
  const progress = useProgress()
  const reset = () => {
    if (window.confirm('Wirklich den gesamten Fortschritt löschen? Das kann nicht rückgängig gemacht werden.')) {
      resetProgress()
    }
  }

  return (
    <section>
      <p className="crumbs no-print">
        <Link to="/more">Mehr</Link> › Fortschritt
      </p>
      <h1>Dein Fortschritt</h1>
      <p className="lead">Gespeichert nur in diesem Browser auf diesem Gerät.</p>

      <div className="cols progress">
        <div className="box">
          <h2>Vokabeln (gewusst)</h2>
          {books.map((b) => {
            const list = unitsOfBook(b.id)
            if (list.length === 0) return null
            return (
              <div key={b.id} className="grp">
                <h3>{b.title}</h3>
                <div className="meters">
                  {list.map((u) => (
                    <Meter key={u.id} label={u.label} items={itemsOfBookUnit(u)} color={u.color} to={`/?u=${u.id}`} />
                  ))}
                </div>
              </div>
            )
          })}
          <div className="grp">
            <h3>Wortfelder</h3>
            <div className="meters">
              {vocabFields.map((f) => (
                <Meter key={f.id} label={f.title} items={itemsOfField(f)} color={FIELD_COLOR} to={`/?u=${f.id}`} />
              ))}
              <Meter label="Eigene" items={ownItems(progress.own)} color={FIELD_COLOR} to="/?u=own&s=fields" />
            </div>
          </div>
        </div>
        <div className="box">
          <h2>Grammatik</h2>
          {progress.mix && (
            <p>
              Letzter Mix-Test ({progress.mix.label}):{' '}
              <b>
                {progress.mix.points}/{progress.mix.max}
              </b>{' '}
              Punkte
            </p>
          )}
          {grades.map((g) => {
            const list = unitsOfGrade(g.grade)
            if (list.length === 0) return null
            return (
              <div key={g.grade} className="grp">
                <h3>
                  {g.title} ({g.cefr})
                </h3>
                <table className="progress-table">
                  <thead>
                    <tr>
                      <th>Einheit</th>
                      <th>Übungen</th>
                      <th>Mini-Test</th>
                    </tr>
                  </thead>
                  <tbody>
                    {list.map((u) => {
                      const test = progress.tests[u.id]
                      return (
                        <tr key={u.id}>
                          <td>
                            <Link to={`/unit/${u.id}`}>
                              {unitNumber(u)} {u.title}
                            </Link>
                          </td>
                          <td className="num">{Math.round(unitDone(u, progress) * 100)} %</td>
                          <td className="num">{test ? `${test.best}/${test.max}` : '–'}</td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            )
          })}
        </div>
      </div>
      <p className="next-step">
        <button type="button" className="btn bad" onClick={reset}>
          Gesamten Fortschritt löschen
        </button>
      </p>
    </section>
  )
}
