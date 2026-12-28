import { useState } from 'react'
import { Link } from 'react-router-dom'
import { getVerb, verbs } from '../../content/verbs.ts'
import { trainerForms, trainerTenses, type TrainerTense } from '../../lib/verbs.ts'
import Marker from './Marker.tsx'

type Col = TrainerTense | 'gp'

/** Zeitgruppen wie in der Vorlage */
const GROUPS: { title: string; cols: Col[] }[] = [
  { title: 'Vergangenheit', cols: ['preterite', 'imperfect', 'perfect', 'pluperfect'] },
  { title: 'Futuro & Condicional', cols: ['present', 'future', 'conditional', 'gp'] },
  { title: 'Subjuntivo & Imperativo', cols: ['present', 'subjunctive', 'imp_afirm', 'imp_neg'] },
]

/** kurze Person: „él/ella/usted" → „él" */
const short = (p: string) => p.split('/')[0]

export default function VerbTable() {
  const [inf, setInf] = useState('tener')
  const [group, setGroup] = useState(0)
  const verb = getVerb(inf) ?? verbs[0]

  return (
    <div className="vtable">
      <h2>Verbtabelle</h2>
      <p className="lead">
        Alle Zeiten für {verbs.length} wichtige Verben: regelmäßig, Stammwechsel und unregelmäßig.
      </p>
      <select value={verb.inf} onChange={(e) => setInf(e.target.value)} aria-label="Verb wählen">
        {verbs.map((v) => (
          <option key={v.inf} value={v.inf}>
            {v.inf} – {v.de}
            {v.note ? ` (${v.note})` : ''}
          </option>
        ))}
      </select>
      <div className="segmented" role="group" aria-label="Zeitgruppe">
        {GROUPS.map((g, i) => (
          <button key={g.title} type="button" aria-pressed={group === i} onClick={() => setGroup(i)}>
            {g.title}
          </button>
        ))}
      </div>
      <div className="tgrid" lang="es">
        {GROUPS[group].cols.map((col) => {
          if (col === 'gp') {
            return (
              <div className="tense" key={col}>
                <h4>Gerundio, Participio</h4>
                <ol className="form-list">
                  <li>
                    <span>Ger.</span>
                    <b>{verb.gerund}</b>
                  </li>
                  <li>
                    <span>Part.</span>
                    <b>{verb.participle}</b>
                  </li>
                </ol>
              </div>
            )
          }
          const t = trainerForms(verb, col)
          const tense = trainerTenses.find((x) => x.id === col)!
          return (
            <div className="tense" key={col}>
              <h4>
                <Marker unit={tense.unit}>{col === 'present' ? 'Presente (Basis)' : tense.name}</Marker>
              </h4>
              {t ? (
                <ol className="form-list">
                  {t.forms.map((f, i) => (
                    <li key={i}>
                      <span>{short(t.persons[i])}</span>
                      <b>{f}</b>
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="mute small">kein gebräuchlicher Imperativ</p>
              )}
            </div>
          )
        })}
      </div>
      <Link to={`/verbs/${verb.inf}`} className="linkish">
        Alle Zeiten von {verb.inf} auf einer Seite
      </Link>
    </div>
  )
}
