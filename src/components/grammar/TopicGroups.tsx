import { useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { getUnit } from '../../content/index.ts'
import { themes } from '../../content/themes.ts'
import type { BookUnit, Unit } from '../../content/types.ts'
import { markColor, unitColors } from '../../lib/color.ts'
import { splitTopic, topicLink } from '../../lib/grammar.ts'
import { useProgress } from '../../lib/progress.ts'
import { unitDone } from '../../lib/stats.ts'
import { Rich } from '../Rich.tsx'

const media = () => window.matchMedia('(min-width: 700px)')
const onChange = (listener: () => void) => {
  const query = media()
  query.addEventListener('change', listener)
  return () => query.removeEventListener('change', listener)
}

/** aufgeklappte Blöcke, bis zum Neuladen gemerkt: „Zurück“ zeigt wieder dieselbe Stelle */
const opened = new Set<string>()

/** Block der Übersicht: am Handy zum Aufklappen, sonst immer offen (in Spalten) */
function Group({
  id,
  look,
  style,
  open = false,
  head,
  children,
}: {
  id: string
  look: 'unit-band' | 'mark-band'
  style?: CSSProperties
  open?: boolean
  head: ReactNode
  children: ReactNode
}) {
  const wide = useSyncExternalStore(onChange, () => media().matches)
  if (wide)
    return (
      <section className="group" style={style}>
        <div className={`group-head ${look}`}>{head}</div>
        <ul>{children}</ul>
      </section>
    )
  return (
    <details
      className="group"
      style={style}
      open={open || opened.has(id)}
      onToggle={(e) => (e.currentTarget.open ? opened.add(id) : opened.delete(id))}
    >
      <summary className={`group-head ${look}`}>{head}</summary>
      <ul>{children}</ul>
    </details>
  )
}

/** Anteil gemachter Übungen (0 % bleibt leer), alle gemacht = Häkchen */
function Done({ ids }: { ids: string[] }) {
  const progress = useProgress()
  const list = ids.map(getUnit).filter((u): u is Unit => !!u)
  const share = list.reduce((sum, u) => sum + unitDone(u, progress), 0) / list.length
  if (!share) return null
  if (share === 1) return <i className="icon yes" role="img" aria-label="alle Übungen gemacht" />
  return (
    <small className="share">
      {Math.round(share * 100)} %<span className="sr-only"> der Übungen gemacht</span>
    </small>
  )
}

/** Übersicht nach Unidad, in der Reihenfolge und den Farben des Buchs. Neues ist fett, Wiederholung normal. */
export function UnitGroups({ list, current }: { list: BookUnit[]; current: string }) {
  return (
    <div className="groups">
      {list.map((bu) => {
        const topics = bu.grammar.map((g, i) => ({ ...splitTopic(g.label), units: g.units, i }))
        const fresh = topics.filter((t) => t.kind !== 'Wiederholung')
        const names = [...fresh, ...topics.filter((t) => t.kind === 'Wiederholung')]
          .map((t) => t.name.replace(/\*/g, ''))
          .join(', ')
        return (
          <Group
            key={bu.id}
            id={bu.id}
            look="unit-band"
            style={unitColors(bu.color)}
            open={bu.id === current}
            head={
              <>
                <span className="unit-tab">{bu.short}</span>
                <h3>
                  <span className="es" lang="es">
                    {bu.title}
                  </span>
                  {fresh.length === 0 && <small className="if-open">alles Wiederholung</small>}
                  <small className="if-closed">
                    {fresh.length === 0 && 'Wiederholung: '}
                    {names}
                  </small>
                </h3>
              </>
            }
          >
            {topics.map((t) => (
              <li key={t.i}>
                <Link to={topicLink(bu, t.i)} className={t.kind === 'Wiederholung' ? undefined : 'fresh'}>
                  <span>
                    <Rich text={t.name} />
                  </span>
                  {t.kind && fresh.length > 0 && <small>{t.kind}</small>}
                  <Done ids={t.units} />
                </Link>
              </li>
            ))}
          </Group>
        )
      })}
    </div>
  )
}

/** Übersicht aller Einheiten nach Thema, jedes Thema in seiner Textmarker-Farbe */
export function ThemeGroups() {
  return (
    <div className="groups">
      {themes.map((t) => (
        <Group
          key={t.id}
          id={t.id}
          look="mark-band"
          style={markColor(t)}
          head={
            <h3>
              {t.title}
              <small className="es" lang="es">
                {t.sample}
              </small>
            </h3>
          }
        >
          {t.units.map((id) => {
            const u = getUnit(id)
            return (
              u && (
                <li key={id}>
                  <Link to={`/unit/${id}`}>
                    <span>{u.title}</span>
                    <small>{u.cefr}</small>
                    <Done ids={[id]} />
                  </Link>
                </li>
              )
            )
          })}
        </Group>
      ))}
    </div>
  )
}
