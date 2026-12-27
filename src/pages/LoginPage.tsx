import type { AuthState, Problem } from '../lib/auth.ts'
import { auth } from '../lib/session.ts'

const PROBLEMS: Record<Problem, string> = {
  foreign:
    'Dieses Konto gehört nicht zu unserer Schule. Nimm dein Schulkonto – das gleiche wie für Outlook und Teams.',
  cancelled: 'Die Anmeldung wurde abgebrochen. Versuch es noch einmal.',
  ended: 'Du wurdest abgemeldet. Bitte melde dich neu an.',
  unreachable: 'Der Login-Server antwortet nicht. Prüfe deine Internetverbindung und versuch es später noch einmal.',
  failed: 'Die Anmeldung hat nicht geklappt. Versuch es noch einmal mit deinem Schulkonto.',
  'not-configured': 'Der Login ist noch nicht fertig eingerichtet.',
}

export default function LoginPage({ state }: { state: Exclude<AuthState, { status: 'signed-in' }> }) {
  const loading = state.status === 'loading'
  return (
    <>
      <header className="top">
        <div className="wrap head">
          <div>
            <h1>Spanisch · Lernbox</h1>
            <p className="sub">Vokabeln, Grammatik und Schreiben für die Oberstufe</p>
          </div>
        </div>
      </header>
      <main className="wrap view">
        <section className="login">
          {!loading && state.problem && (
            <div className="callout callout-warning" role="alert">
              <div>
                <p>{PROBLEMS[state.problem]}</p>
                {state.detail && <p className="mute">Technische Angabe: {state.detail}</p>}
              </div>
            </div>
          )}
          <div className="icard">
            <span className="tab">Anmelden</span>
            <p className="word">¡Hola!</p>
            {loading ? (
              <p role="status">Anmeldung läuft …</p>
            ) : (
              <>
                <p>Die Lernbox ist nur für Schüler:innen unserer Schule.</p>
                <button type="button" className="btn dark" disabled={state.busy} onClick={() => void auth.signIn()}>
                  {state.busy ? 'Weiter zu Microsoft …' : 'Mit Schulkonto anmelden'}
                </button>
              </>
            )}
          </div>
          <p className="note">
            Du meldest dich direkt bei Microsoft an, dein Passwort bleibt dort. Die Lernbox speichert deinen Namen und
            deine Schul-E-Mail.
          </p>
        </section>
      </main>
    </>
  )
}
