import type { ReactNode } from 'react'
import { useAuth } from '../lib/session.ts'
import LoginPage from '../pages/LoginPage.tsx'

/** Ohne Anmeldung ist nur die Login-Seite zu sehen. Die Daten selbst schützt die Datenbank (supabase/login.sql). */
export default function AuthGate({ children }: { children: ReactNode }) {
  const state = useAuth()
  return state.status === 'signed-in' ? children : <LoginPage state={state} />
}
