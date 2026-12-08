import { useEffect } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { getBookUnit } from '../content/index.ts'
import { books, getBook } from '../content/meta.ts'
import { longDate } from '../lib/plan.ts'
import { useProgress } from '../lib/progress.ts'
import { setSettings, useSettings, type Shelf } from '../lib/settings.ts'
import Countdown from './Countdown.tsx'
import ErrorBoundary from './ErrorBoundary.tsx'
import Toast from './Toast.tsx'

const TABS = [
  { to: '/', label: 'Vokabeln', match: (p: string) => p === '/' || p.startsWith('/vocab') },
  {
    to: '/grammar',
    label: 'Grammatik',
    match: (p: string) => ['/grammar', '/unit', '/verbs', '/tenses'].some((x) => p.startsWith(x)),
  },
  { to: '/writing', label: 'Schreiben', match: (p: string) => p.startsWith('/writing') || p.startsWith('/text-types') },
  { to: '/plan', label: 'Plan', match: (p: string) => p.startsWith('/plan') },
  {
    to: '/more',
    label: 'Mehr',
    match: (p: string) => ['/more', '/mix', '/progress', '/search', '/mistakes'].some((x) => p.startsWith(x)),
  },
]

const SHELVES: { id: Shelf; label: string }[] = [
  ...books.map((b) => ({ id: b.id, label: b.short })),
  { id: 'fields', label: 'Wortfelder' },
]

/** Stoff der Schularbeit kurz: „B1 U1–U3" */
function examLabel(units: string[]) {
  const list = units.map((id) => getBookUnit(id)).filter((u) => !!u)
  if (list.length === 0) return ''
  const byBook = new Map<string, string[]>()
  for (const u of list) byBook.set(u.book, [...(byBook.get(u.book) ?? []), u.short])
  return [...byBook].map(([book, shorts]) => `${getBook(book)?.short} ${shorts.join(', ')}`).join(' · ')
}

export default function Layout() {
  const { pathname } = useLocation()
  const settings = useSettings()
  const { exam } = useProgress()
  const book = settings.shelf === 'fields' ? undefined : getBook(settings.shelf)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <>
      <header className="top no-print">
        <div className="wrap head">
          <div>
            <h1>
              <Link to="/">Spanisch · Lernbox</Link>
            </h1>
            <p className="sub">
              {book ? `${book.title} · ${book.classes}` : 'Meine Wortfelder'}
              {exam && ` · Schularbeit ${longDate(exam.date)}: ${examLabel(exam.units)}`}
            </p>
          </div>
          <Countdown />
        </div>
        <div className="wrap shelves">
          <div className="seg" role="group" aria-label="Band wählen">
            {SHELVES.map((s) => (
              <button
                key={s.id}
                type="button"
                className="chip"
                aria-pressed={settings.shelf === s.id}
                onClick={() => setSettings({ shelf: s.id })}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
      </header>
      <div className="tabbar no-print">
        <nav className="wrap tabs" aria-label="Bereiche">
          {TABS.map((t) => {
            const on = t.match(pathname)
            return (
              <Link key={t.to} to={t.to} className={on ? 'on' : undefined} aria-current={on ? 'page' : undefined}>
                {t.label}
              </Link>
            )
          })}
        </nav>
      </div>
      <main className="wrap view">
        {/* Absturz einer Seite: Meldung, Kopf und Tabs bleiben bedienbar; neuer Pfad = neuer Versuch */}
        <ErrorBoundary key={pathname}>
          <Outlet />
        </ErrorBoundary>
      </main>
      <Toast />
    </>
  )
}
