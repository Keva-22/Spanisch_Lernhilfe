import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter, MemoryRouter } from 'react-router-dom'
import App from './App.tsx'
import './index.css'

// Der HashRouter braucht eine echte Seitenadresse (Doppelklick: file://, Server: http/https).
// In Vorschau-Fenstern (blob:/about:-Adresse) gibt es keine – dann läuft die Lernbox ohne Adresszeile.
const Router = ['http:', 'https:', 'file:'].includes(location.protocol) ? HashRouter : MemoryRouter

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Router>
      <App />
    </Router>
  </StrictMode>,
)
