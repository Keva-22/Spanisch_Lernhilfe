// Login mit dem Schulkonto (Microsoft über Supabase). Plan, Regeln und Entscheidungen: docs/AUTH-PLAN.md
// Ob ein Konto zur Schule gehört, entscheidet allein der Server (supabase/login.sql). Hier wird es nur angezeigt.
import { createClient, isAuthRetryableFetchError } from '@supabase/supabase-js'
import { isSecretKey } from './auth-config.ts'
import { isObject } from './stored.ts'

export interface Account {
  id: string
  name: string
  email: string
}

export type Problem =
  | 'not-configured' // Einrichtung unvollständig (docs/AUTH-SETUP.md)
  | 'unreachable' // kein Internet, Server gestört oder Projekt pausiert
  | 'foreign' // Konto gehört nicht zur Schule
  | 'cancelled' // bei Microsoft abgebrochen
  | 'ended' // abgemeldet: in einem anderen Tab, vom Server oder weil das Konto gelöscht wurde
  | 'failed'

export type AuthState =
  | { status: 'loading' }
  | { status: 'signed-out'; problem?: Problem; /** technische Angabe für die Fehlersuche */ detail?: string; busy?: boolean }
  | { status: 'signed-in'; account: Account }

type Store = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>

/** alles, was der Login vom Browser braucht (im Test nachgestellt) */
export interface AuthEnv {
  url: string
  key: string
  fetch: typeof fetch
  /** localStorage */
  storage: Store
  /** sessionStorage: gilt nur für diesen Tab */
  tab: Store
  page: { readonly href: string; replace: (url: string) => void; open: (url: string) => void }
}

export type Auth = ReturnType<typeof createAuth>

export const SESSION_KEY = 'spanisch-lernhilfe:auth:v1'
export const ACCOUNT_KEY = 'spanisch-lernhilfe:account:v1'
const ROUTE_KEY = 'spanisch-lernhilfe:route'

type Failure = { problem: Problem; detail?: string }

/**
 * Antworten, die nichts über die Anmeldung aussagen: Projekt pausiert (540) oder gesperrt (402), zu viele Anfragen
 * aus dem Schulnetz (429), Serverfehler. Die Bibliothek würde dabei teilweise abmelden – darum gelten sie als „kein Internet“.
 */
const isOutage = (status: number) => status === 402 || status === 429 || status >= 500

/** Rückkehr von Microsoft: `?code=…` oder `?error=…`. Text aus der Adresse wird nie angezeigt, nur bekannte Kürzel. */
function readReturn(href: string): { code: string | null; failure?: Failure } | null {
  const query = new URL(href).searchParams
  const error = query.get('error')
  if (error === null) return query.has('code') ? { code: query.get('code') } : null
  const reason = query.get('error_code') ?? ''
  const text = query.get('error_description') ?? ''
  if (text === 'school_account_required') return { code: null, failure: { problem: 'foreign' } }
  const detail = [...[error, reason].filter((s) => /^[a-z_]{1,40}$/.test(s)), ...(text.match(/AADSTS\d+/) ?? [])].join(' · ')
  return {
    code: null,
    failure: { problem: error === 'access_denied' && !reason ? 'cancelled' : 'failed', ...(detail && { detail }) },
  }
}

/**
 * Wer auf diesem Gerät angemeldet ist: vom Server geprüftes Konto, nur gültig, solange auch die Sitzung da ist.
 * Alle Tabs teilen diesen Eintrag. Ändern darf ihn nur der Tab, in dem man sich an- oder abmeldet; die anderen lesen mit (sync).
 */
function readAccount(storage: Store): Account | null {
  try {
    const a: unknown = JSON.parse(storage.getItem(ACCOUNT_KEY) ?? 'null')
    if (!isObject(a) || storage.getItem(SESSION_KEY) === null) return null
    const { id, name, email } = a
    return typeof id === 'string' && typeof name === 'string' && typeof email === 'string' ? { id, name, email } : null
  } catch {
    return null
  }
}

export function createAuth({ url, key, fetch, storage, tab, page }: AuthEnv) {
  const configured = url !== '' && key !== '' && !isSecretKey(key)
  const known = readAccount(storage)
  if (!known) {
    // Abgemeldet heißt: Auch eine liegen gebliebene Sitzung gilt nicht mehr (z. B. Tab beim Abmelden geschlossen).
    storage.removeItem(ACCOUNT_KEY)
    storage.removeItem(SESSION_KEY)
  }

  const client = configured
    ? createClient(url, key, {
        // PKCE: Rückkehr über ?code=… – der #-Teil der Adresse gehört unseren Seiten (HashRouter)
        auth: { flowType: 'pkce', detectSessionInUrl: false, storageKey: SESSION_KEY, storage },
        global: {
          fetch: async (input, init) => {
            const res = await fetch(input, init)
            if (isOutage(res.status)) throw new TypeError(`Server nicht verfügbar (${res.status})`)
            return res
          },
        },
      })
    : null

  let state: AuthState = { status: 'loading' }
  const listeners = new Set<() => void>()
  const set = (next: AuthState) => {
    state = next
    listeners.forEach((l) => l())
  }

  function enter(account: Account) {
    try {
      storage.setItem(ACCOUNT_KEY, JSON.stringify(account))
    } catch {
      // voller Speicher: Anmeldung gilt bis zum Neuladen
    }
    set({ status: 'signed-in', account })
  }

  /** dieses Gerät abmelden; andere Geräte bleiben angemeldet */
  async function leave(failure?: Failure) {
    storage.removeItem(ACCOUNT_KEY)
    set({ status: 'signed-out', ...failure })
    await client?.auth.signOut({ scope: 'local' })
  }

  /** Profil lesen: Die Datenbank zeigt es nur Konten der Schule. */
  async function loadAccount(id: string): Promise<Account | Failure> {
    if (!client) return { problem: 'not-configured' }
    const { data: auth } = await client.auth.getSession()
    if (!auth.session) return { problem: 'unreachable' }
    const { data, error, status } = await client.from('profiles').select('id, display_name, email').eq('id', id).maybeSingle()
    if (data) return { id: data.id, name: data.display_name, email: data.email }
    if (!error) return { problem: 'foreign' }
    if (status === 0) return { problem: 'unreachable' }
    // PGRST205 = Tabelle fehlt
    return { problem: error.code === 'PGRST205' ? 'not-configured' : 'failed', detail: error.code }
  }

  /** bekanntes Konto ist schon drin: im Hintergrund prüfen, ob es noch gilt */
  async function recheck(id: string) {
    const result = await loadAccount(id)
    if (state.status !== 'signed-in' || state.account.id !== id) return
    if (!('problem' in result)) enter(result)
    else if (result.problem === 'foreign') await leave({ problem: 'ended' })
  }

  /** beim Laden der Seite einmal aufrufen, noch bevor etwas angezeigt wird */
  async function start() {
    const back = readReturn(page.href)
    if (back) {
      page.replace(new URL('.', page.href).href + (tab.getItem(ROUTE_KEY) ?? '#/'))
      tab.removeItem(ROUTE_KEY)
    }
    if (!client) return set({ status: 'signed-out', problem: 'not-configured' })

    // Der Server hat die Sitzung beendet. (Im Rückruf keine weiteren Aufrufe der Bibliothek, sie würde blockieren.)
    client.auth.onAuthStateChange((event) => {
      if (event !== 'SIGNED_OUT' || state.status !== 'signed-in' || storage.getItem(SESSION_KEY) !== null) return
      storage.removeItem(ACCOUNT_KEY)
      set({ status: 'signed-out', problem: 'ended' })
    })

    if (known) {
      set({ status: 'signed-in', account: known })
      return recheck(known.id)
    }
    if (!back?.code) return set({ status: 'signed-out', ...back?.failure })
    const { data, error } = await client.auth.exchangeCodeForSession(back.code)
    if (error) {
      return set({
        status: 'signed-out',
        ...(isAuthRetryableFetchError(error) ? { problem: 'unreachable' } : { problem: 'failed', detail: error.code }),
      })
    }
    const result = await loadAccount(data.user.id)
    if ('problem' in result) await leave(result)
    else enter(result)
  }

  /** Läuft der Server, und ist Microsoft eingeschaltet? Sonst landet man auf einer unverständlichen Fehlerseite. */
  async function checkServer(): Promise<Failure | null> {
    try {
      const res = await fetch(`${url}/auth/v1/settings`, { headers: { apikey: key }, signal: AbortSignal.timeout(15_000) })
      if (isOutage(res.status)) return { problem: 'unreachable', detail: String(res.status) }
      if (!res.ok) return { problem: 'not-configured', detail: String(res.status) }
      return (await res.json()).external?.azure ? null : { problem: 'not-configured' }
    } catch {
      return { problem: 'unreachable' }
    }
  }

  async function signIn() {
    if (!client || (state.status === 'signed-out' && state.busy)) return
    set({ status: 'signed-out', busy: true })
    const failure = await checkServer()
    if (failure) return set({ status: 'signed-out', ...failure })
    const { data } = await client.auth.signInWithOAuth({
      provider: 'azure',
      options: {
        redirectTo: new URL('.', page.href).href,
        scopes: 'email profile',
        queryParams: { prompt: 'select_account' },
        skipBrowserRedirect: true,
      },
    })
    if (!data.url) return set({ status: 'signed-out', problem: 'failed' })
    tab.setItem(ROUTE_KEY, new URL(page.href).hash)
    page.open(data.url)
  }

  return {
    getState: () => state,
    subscribe(listener: () => void) {
      listeners.add(listener)
      return () => {
        listeners.delete(listener)
      }
    },
    start,
    signIn,
    /** anderer Tab: An- oder Abmeldung übernehmen (bei Änderungen am Speicher und beim Zurückkehren in den Tab) */
    sync() {
      const account = readAccount(storage)
      if (state.status === 'signed-in' && !account) set({ status: 'signed-out', problem: 'ended' })
      else if (account && state.status !== 'loading' && (state.status === 'signed-out' || state.account.id !== account.id)) {
        set({ status: 'signed-in', account })
      }
    },
    signOut: () => leave(),
    /** Seite aus dem Zwischenspeicher zurückgeholt („Zurück“ bei Microsoft): Knopf wieder freigeben */
    resume() {
      if (state.status === 'signed-out' && state.busy) set({ status: 'signed-out' })
    },
  }
}
