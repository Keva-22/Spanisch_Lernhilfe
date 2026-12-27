import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './App.tsx'
import AuthGate from './components/AuthGate.tsx'
import ErrorBoundary from './components/ErrorBoundary.tsx'
import './index.css'
import { auth } from './lib/session.ts'

// Vor dem ersten Anzeigen: Rückkehr von Microsoft auswerten und die Adresse aufräumen, erst dann liest sie der HashRouter.
void auth.start()
// Safari holt die Seite bei „Zurück“ aus dem Zwischenspeicher, samt gesperrtem Login-Knopf.
addEventListener('pageshow', (e) => {
  if (e.persisted) auth.resume()
})
// An- oder Abmeldung in einem anderen Tab übernehmen
addEventListener('storage', auth.sync)
document.addEventListener('visibilitychange', auth.sync)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* Absturz außerhalb einer Seite (z. B. im Kopf) – Meldung statt weißer Seite */}
    <ErrorBoundary wrap>
      <AuthGate>
        <HashRouter>
          <App />
        </HashRouter>
      </AuthGate>
    </ErrorBoundary>
  </StrictMode>,
)
