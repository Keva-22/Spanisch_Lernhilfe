import { useState } from 'react'
import { Link } from 'react-router-dom'
import { bookUnits, getBookUnit } from '../content/index.ts'
import { books } from '../content/meta.ts'
import type { BookUnit } from '../content/types.ts'
import { unitColors } from '../lib/color.ts'
import { useMedia, WIDE } from '../lib/media.ts'
import { buildPlan, dayLabel, daysUntil, examLabel, isoDate, longDate, parseDate, selfGroups } from '../lib/plan.ts'
import { setExam, setPlanDone, setSelf, useProgress, type SelfRating } from '../lib/progress.ts'

/** mark = Zeichen im Korrekturrand: Häkchen, Welle, Kreuz */
const RATINGS: { value: SelfRating; label: string; mark: string }[] = [
  { value: 2, label: 'sicher', mark: 'ok' },
  { value: 1, label: 'geht so', mark: 'mid' },
  { value: 0, label: 'unsicher', mark: 'bad' },
]

export default function PlanPage() {
  const progress = useProgress()
  const [draft, setDraft] = useState(() => progress.exam ?? { date: '', units: [] as string[] })
  const selected = draft.units.map((id) => getBookUnit(id)).filter((u): u is BookUnit => !!u)
  const exam = progress.exam
  const days = exam ? buildPlan(exam.date, selected) : []
  const [today] = useState(() => isoDate(new Date()))
  /** ist alles eingetragen, bleibt der Kasten zu und der Lernplan steht oben */
  const [startOpen] = useState(() => !exam || exam.units.length === 0)
  const wide = useMedia(WIDE)
  const left = exam ? daysUntil(exam.date) : null
  const counts = { 0: 0, 1: 0, 2: 0 }
  const groups = selfGroups(selected)
  groups.forEach((g) =>
    g.items.forEach((it) => {
      const r = progress.self[it.id]
      if (r !== undefined) counts[r]++
    }),
  )

  const change = (next: { date: string; units: string[] }) => {
    setDraft(next)
    if (/^\d{4}-\d{2}-\d{2}$/.test(next.date)) setExam(next)
  }
  const toggleUnit = (id: string) =>
    change({
      ...draft,
      units: draft.units.includes(id)
        ? draft.units.filter((x) => x !== id)
        : bookUnits.filter((u) => u.id === id || draft.units.includes(u.id)).map((u) => u.id),
    })

  return (
    <section className="plan-tab">
      <h2 className="sr-only">Plan</h2>
      <details className="exam" open={wide || startOpen}>
        <summary>
          <span>
            <span className="exam-title">Schularbeit{exam && ` am ${longDate(exam.date)}`}</span>
            <span className="mute">{exam ? examLabel(exam.units) || 'noch ohne Unidades' : 'Datum und Unidades eintragen'}</span>
          </span>
        </summary>
        <div className="exam-date">
          <label className="field">
            <span>Datum</span>
            <input type="date" value={draft.date} onChange={(e) => change({ ...draft, date: e.target.value })} />
          </label>
          {exam && (
            <button
              type="button"
              className="btn"
              onClick={() => {
                setExam(undefined)
                setDraft({ date: '', units: [] })
              }}
            >
              Eintrag löschen
            </button>
          )}
        </div>
        <p className="lead">Welche Unidades kommen? (Stoffliste deiner Lehrkraft)</p>
        {books.map((b) => {
          const list = bookUnits.filter((u) => u.book === b.id)
          if (list.length === 0) return null
          return (
            <div key={b.id} className="exam-units">
              <span className="mute">{b.short}</span>
              <div className="seg" role="group" aria-label={`Unidades ${b.short}`}>
                {list.map((u) => (
                  <button
                    key={u.id}
                    type="button"
                    className="chip uc multi"
                    style={unitColors(u.color)}
                    title={u.title}
                    aria-pressed={draft.units.includes(u.id)}
                    onClick={() => toggleUnit(u.id)}
                  >
                    <span className="lg">{u.label}</span>
                    <span className="sm">{u.short}</span>
                  </button>
                ))}
              </div>
            </div>
          )
        })}
        {!draft.date && <p className="note">Trag zuerst das Datum ein – dann entsteht der Lernplan.</p>}
      </details>

      <div className="plan">
        <div>
          <h2>Lernplan{exam && left !== null && left > 0 ? ` bis ${dayLabel(parseDate(exam.date))}` : ''}</h2>
          {!exam ? (
            <p className="lead">Noch keine Schularbeit eingetragen.</p>
          ) : left !== null && left <= 0 ? (
            <p className="lead">
              {left === 0 ? 'Heute ist die Schularbeit – ¡suerte!' : 'Die Schularbeit ist vorbei. Trag oben die nächste ein.'}
            </p>
          ) : selected.length === 0 ? (
            <p className="lead">Wähle oben die Unidades der Schularbeit.</p>
          ) : (
            <>
              <p className="lead">
                Ein Block pro Tag, abhaken wenn erledigt.
                {left !== null && left > 14 && ' Der Plan beginnt zwei Wochen vor der Schularbeit.'}
              </p>
              <ol className="ruled days">
                {days.map((d) => (
                  <li key={d.date} className={d.date === today ? 'today' : undefined}>
                    <b>
                      {d.label} {d.date === today && <span>heute</span>}
                    </b>
                    {d.items.map((it) => {
                      const key = `${d.date}|${it.text}`
                      return (
                        <div key={key} className="day-task">
                          <label>
                            <input
                              type="checkbox"
                              checked={!!progress.planDone[key]}
                              onChange={(e) => setPlanDone(key, e.target.checked)}
                            />
                            <span>{it.text}</span>
                          </label>
                          {it.to && (
                            <Link to={it.to} className="go" aria-label={`Los: ${it.text}`}>
                              Los
                            </Link>
                          )}
                        </div>
                      )
                    })}
                  </li>
                ))}
              </ol>
            </>
          )}
        </div>
        <div>
          <h2>Stoffliste mit Selbsteinschätzung</h2>
          {groups.length === 0 ? (
            <p className="lead">Sobald du Unidades gewählt hast, steht hier die Stoffliste zum Einschätzen.</p>
          ) : (
            <>
              <p className="lead">
                Wie auf dem Blatt deiner Lehrkraft. Bei „unsicher“ führt der Link direkt zum Üben.{' '}
                <span className="num">
                  {counts[2]} sicher, {counts[1]} geht so, {counts[0]} unsicher
                </span>
              </p>
              {groups.map((g) => (
                <div key={g.title} className="grp">
                  <h3>{g.title}</h3>
                  <ul className="ruled task-list self-list">
                    {g.items.map((it) => (
                      <li key={it.id} className={RATINGS.find((r) => r.value === progress.self[it.id])?.mark}>
                        <span>{it.text}</span>
                        <Link to={it.to} className="go" aria-label={`Üben: ${it.text}`}>
                          üben
                        </Link>
                        <div className="segmented" role="group" aria-label={`Selbsteinschätzung: ${it.text}`}>
                          {RATINGS.map((r) => (
                            <button
                              key={r.value}
                              type="button"
                              aria-pressed={progress.self[it.id] === r.value}
                              onClick={() => setSelf(it.id, progress.self[it.id] === r.value ? undefined : r.value)}
                            >
                              {r.label}
                            </button>
                          ))}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </>
          )}
        </div>
      </div>
      <p className="note">
        Vokabeln: <i>Vocabulario cronológico</i> der Bücher, ohne Beispielsätze. Die Grafiken in den Mustertexten sind
        erfundene Übungsdaten. Fortschritt, eigene Wörter und Entwürfe werden nur in diesem Browser gespeichert.
      </p>
    </section>
  )
}
