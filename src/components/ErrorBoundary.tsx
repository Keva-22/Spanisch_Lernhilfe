import { Component, type ReactNode } from 'react'
import { resetProgress } from '../lib/progress.ts'
import { resetSettings } from '../lib/settings.ts'

/** neu laden, auf der Startseite (gilt auch, wenn der Fehler nur auf einer Unterseite auftritt) */
function restart() {
  try {
    location.hash = '#/'
  } catch {
    // Vorschau-Fenster ohne Adresse: einfach neu laden
  }
  location.reload()
}

function resetView() {
  resetSettings()
  restart()
}

function resetAll() {
  if (!confirm('Wirklich alles zurücksetzen? Dein ganzer Lernstand (Übungen, Tests, Vokabeln, Plan) wird gelöscht.')) return
  resetSettings()
  resetProgress()
  restart()
}

/**
 * Fängt Abstürze beim Anzeigen ab. Ohne sie bleibt die Seite ganz weiß (React entfernt dann alles);
 * mit ihr erscheinen Fehlertext und Knöpfe zum Reparieren.
 */
export default class ErrorBoundary extends Component<
  { children: ReactNode; /** mit Seitenrand (ganz außen, ohne Layout) */ wrap?: boolean },
  { message: string | null }
> {
  state = { message: null as string | null }

  static getDerivedStateFromError(error: unknown) {
    return { message: error instanceof Error ? error.message : String(error) }
  }

  render() {
    if (this.state.message === null) return this.props.children
    const box = (
      <section className="page" role="alert">
        <h1>Hier ist etwas schiefgelaufen</h1>
        <p>Die Lernbox konnte diese Seite nicht anzeigen. Dein Lernstand ist noch gespeichert.</p>
        <p className="muted">
          Fehler: <code>{this.state.message}</code>
        </p>
        <p className="row">
          <button type="button" className="btn dark" onClick={restart}>
            Zur Startseite
          </button>
          <button type="button" className="btn" onClick={resetView}>
            Ansicht zurücksetzen
          </button>
          <button type="button" className="btn bad" onClick={resetAll}>
            Alles zurücksetzen
          </button>
        </p>
        <p className="muted">
          Kommt der Fehler wieder, setze zuerst die Ansicht zurück (Band, Unidad, Filter) – dein Lernstand bleibt dabei
          erhalten. „Alles zurücksetzen“ löscht auch den Lernstand.
        </p>
      </section>
    )
    return this.props.wrap ? <main className="wrap view">{box}</main> : box
  }
}
