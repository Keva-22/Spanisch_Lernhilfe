import type { TopicCard } from '../../content/types.ts'
import { Rich } from '../Rich.tsx'

const List = ({ items }: { items: string[] }) => (
  <ul>
    {items.map((x) => (
      <li key={x}>
        <Rich text={x} />
      </li>
    ))}
  </ul>
)

/** Themen-Baukasten: Inhalte und Argumente einer Unidad */
export default function ThemeCards({ topics }: { topics: TopicCard[] }) {
  return (
    <div className="cols theme-cards" lang="es">
      {topics.map((t) => (
        <div key={t.title} className={t.proCon || t.table ? 'tcard wide' : 'tcard'}>
          <h3>
            <Rich text={t.title} />
          </h3>
          {t.items && <List items={t.items} />}
          {t.proCon && (
            <div className="pro-con">
              <div>
                <h4>Ventajas</h4>
                <List items={t.proCon.pro} />
              </div>
              <div>
                <h4>Desventajas</h4>
                <List items={t.proCon.con} />
              </div>
            </div>
          )}
          {t.table && (
            <div className="table-wrap">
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
