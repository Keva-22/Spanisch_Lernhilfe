import { useEffect } from 'react'
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { books, getBook } from '../content/meta.ts'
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

export default function Layout() {
  const { pathname, search } = useLocation()
  const navigate = useNavigate()
  const settings = useSettings()
  const book = settings.shelf === 'fields' ? undefined : getBook(settings.shelf)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <>
      <header className="top no-print">
        <div className="wrap head">
          <div className="brand">
            <h1>
              <Link to="/">Spanisch · Lernbox</Link>
            </h1>
            <p className="sub">{book ? `${book.title} · ${book.classes}` : 'Meine Wortfelder'}</p>
          </div>
          <div className="shelves segmented" role="group" aria-label="Band wählen">
            {SHELVES.map((s) => (
              <button
                key={s.id}
                type="button"
                aria-pressed={settings.shelf === s.id}
                onClick={() => {
                  setSettings({ shelf: s.id })
                  // ein offenes Grammatik-Thema gehört zu einem Band → zurück zur Übersicht
                  if (pathname === '/grammar' && search) navigate('/grammar')
                }}
              >
                {s.label}
              </button>
            ))}
          </div>
          <Countdown />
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
