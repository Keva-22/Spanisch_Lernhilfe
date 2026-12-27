import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import { configProblem } from './src/lib/auth-config.ts'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // Alles, was mit VITE_ beginnt, landet öffentlich im Browser → vorher prüfen.
  const problem = configProblem(loadEnv(mode, import.meta.dirname, 'VITE_'))
  if (problem) throw new Error(problem)

  return {
    // Relativer Pfad: funktioniert auf GitHub Pages unabhängig vom Repo-Namen (HashRouter).
    base: './',
    plugins: [react()],
    // Fester Port: Nur http://localhost:5173 ist beim Login als Rücksprungadresse eingetragen (docs/AUTH-SETUP.md).
    server: { port: 5173, strictPort: true },
    preview: { port: 5173, strictPort: true },
    // Alle Lerninhalte sind Text und stecken bewusst in einem Bundle (nach dem Laden offline nutzbar).
    build: { chunkSizeWarningLimit: 2500 },
  }
})
