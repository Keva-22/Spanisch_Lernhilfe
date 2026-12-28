import { Link, useParams } from 'react-router-dom'
import { Rich } from '../components/Rich.tsx'
import SpeakButton from '../components/SpeakButton.tsx'
import { getTextType } from '../content/index.ts'
import { getGrade } from '../content/meta.ts'
import { spread } from '../lib/media.ts'
import NotFoundPage from './NotFoundPage.tsx'

export default function TextTypePage() {
  const { id = '' } = useParams()
  const t = getTextType(id)
  if (!t) return <NotFoundPage />

  return (
    <div className="page text-type-page">
      <p className="crumbs no-print">
        <Link to="/writing">Schreiben</Link> › {t.title}
      </p>
      <div className="page-head">
        <h1>{t.title}</h1>
        <button type="button" className="btn no-print" onClick={() => window.print()}>
          Drucken
        </button>
      </div>
      <p className="lead">
        Ab {getGrade(t.grade)?.title}, {t.cefr}. <Rich text={t.description} />
      </p>

      <section className="grp">
        <h2>Aufbau und Redemittel</h2>
        <ol className="ruled numbered spread" style={spread(t.structure.length)}>
          {t.structure.map((part) => (
            <li key={part.part}>
              <h3>{part.part}</h3>
              <p>
                <Rich text={part.tip} links />
              </p>
              <ul className="phrase-list">
                {part.phrases.map((p) => (
                  <li key={p.es}>
                    <span className="es" lang="es">
                      {p.es}
                    </span>
                    <span className="de">{p.de}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      {t.variant && (
        <section className="grp">
          <h2>Aufbau {t.variant.label}</h2>
          <ol className="ruled numbered spread" style={spread(t.variant.structure.length)}>
            {t.variant.structure.map((part) => (
              <li key={part.part}>
                <h3>{part.part}</h3>
                <p>
                  <Rich text={part.tip} links />
                </p>
              </li>
            ))}
          </ol>
        </section>
      )}

      {t.phrases.map((group) => (
        <section key={group.title} className="grp">
          <h2>{group.title}</h2>
          <ul className="phrase-list">
            {group.items.map((p) => (
              <li key={p.es}>
                <span className="es" lang="es">
                  {p.es}
                </span>
                <span className="de">{p.de}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}

      {t.model && (
        <section className="grp">
          <h2>Musterbeispiel</h2>
          <p>
            <strong>Aufgabe:</strong> <Rich text={t.model.task} />
          </p>
          <div className="paper" lang="es">
            {t.model.text.split('\n').map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>
          <p className="no-print">
            <SpeakButton text={t.model.text} label="Mustertext vorlesen" />
          </p>
          <details>
            <summary>Deutsche Übersetzung</summary>
            {t.model.de.split('\n').map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </details>
        </section>
      )}

      {t.models?.map((m, k) => (
        <section key={m.title} className="grp">
          <h2>
            Modelo {String.fromCharCode(65 + k)}: <span lang="es">{m.title}</span>
          </h2>
          <p lang="es">
            <strong lang="de">Aufgabe:</strong> {m.task}
          </p>
          {m.points && (
            <ul lang="es">
              {m.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          )}
          <div className="paper" lang="es">
            {m.head?.map((h) => (
              <p className="meta" key={h}>
                {h}
              </p>
            ))}
            {m.body.map(([h, text], i) => (
              <div key={i}>
                {h && <p className="h">{h}</p>}
                <p>{text}</p>
              </div>
            ))}
          </div>
        </section>
      ))}

      <section className="grp">
        <h2>Checkliste vor der Abgabe</h2>
        <ul className="ruled tick-list">
          {t.checklist.map((item) => (
            <li key={item}>
              <Rich text={item} />
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
