import type { TopicCard } from '../../content/types.ts'
import { Rich } from '../Rich.tsx'

/** Themen-Baukasten: Inhalte und Argumente einer Unidad */
export default function ThemeCards({ topics }: { topics: TopicCard[] }) {
  return (
    <div className="cols">
      {topics.map((t) => (
        <div key={t.title} className={t.proCon || t.table ? 'tcard wide' : 'tcard'}>
          <h4>
            <Rich text={t.title} />
          </h4>
          {t.items && (
            <ul>
              {t.items.map((x) => (
                <li key={x}>
                  <Rich text={x} />
                </li>
              ))}
            </ul>
          )}
          {t.proCon && (
            <div className="pc">
              <div className="plus">
                <b>Ventajas</b>
                <ul>
                  {t.proCon.pro.map((x) => (
                    <li key={x}>
                      <Rich text={x} />
                    </li>
                  ))}
                </ul>
              </div>
              <div className="minus">
                <b>Desventajas</b>
                <ul>
                  {t.proCon.con.map((x) => (
                    <li key={x}>
                      <Rich text={x} />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
          {t.table && (
            <div className="scroll">
              <table>
                <thead>
                  <tr>
                    {t.table.head.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {t.table.rows.map((r) => (
                    <tr key={r[0]}>
                      {r.map((c, k) => (
                        <td key={k}>{k === 0 ? <b>{c}</b> : <Rich text={c} />}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
