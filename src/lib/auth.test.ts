// Login mit dem Schulkonto: echte Supabase-Bibliothek, nachgebaut ist nur der Server (Antworten je Adresse).
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ACCOUNT_KEY, SESSION_KEY, createAuth } from './auth.ts'
import { configProblem, isSecretKey } from './auth-config.ts'

const URL_ = 'https://ref.supabase.co'
const KEY = 'sb_publishable_test'
const HOME = 'https://name.github.io/Spanisch_Lernhilfe/'

const jwt = (payload: object) => ['{"alg":"HS256"}', JSON.stringify(payload), 'x'].map((p) => btoa(p)).join('.')
const now = () => Math.floor(Date.now() / 1000)

/** Sitzung, wie sie der Login-Server schickt */
const session = (id: string, expiresIn = 3600) => ({
  access_token: jwt({ sub: id, exp: now() + expiresIn }),
  token_type: 'bearer',
  expires_in: expiresIn,
  expires_at: now() + expiresIn,
  refresh_token: `refresh-${id}`,
  user: { id, aud: 'authenticated', email: `${id}@schule.example`, app_metadata: {}, user_metadata: {}, created_at: '' },
})
const profile = (id: string) => ({ id, display_name: `Name ${id}`, email: `${id}@schule.example` })
const account = (id: string) => ({ id, name: `Name ${id}`, email: `${id}@schule.example` })

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json', 'x-supabase-api-version': '2024-01-01' },
  })
const offline = () => {
  throw new TypeError('Failed to fetch')
}

type Answer = () => Response
interface Server {
  settings: Answer
  code: Answer
  refresh: Answer
  logout: Answer
  profiles: Answer
}

function memory(start: Record<string, string> = {}) {
  const data = new Map(Object.entries(start))
  return {
    data,
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => void data.set(k, v),
    removeItem: (k: string) => void data.delete(k),
  }
}

/** Browser + Server nachstellen */
function setup(o: { href?: string; stored?: Record<string, string>; tab?: Record<string, string>; server?: Partial<Server>; url?: string; key?: string } = {}) {
  const server: Server = {
    settings: () => json({ external: { azure: true } }),
    code: () => json(session('ana')),
    refresh: () => json(session('ana')),
    logout: () => new Response(null, { status: 204 }),
    profiles: () => json([profile('ana')]),
    ...o.server,
  }
  const calls: string[] = []
  const storage = memory(o.stored)
  const tab = memory(o.tab)
  const opened: string[] = []
  const page = {
    href: o.href ?? `${HOME}#/`,
    replace(url: string) {
      page.href = new URL(url, page.href).href
    },
    open: (url: string) => void opened.push(url),
  }
  const fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = new URL(input instanceof Request ? input.url : String(input))
    calls.push(`${init?.method ?? 'GET'} ${url.pathname}${url.search}`)
    if (url.pathname === '/auth/v1/settings') return server.settings()
    if (url.pathname === '/auth/v1/token') return url.searchParams.get('grant_type') === 'pkce' ? server.code() : server.refresh()
    if (url.pathname === '/auth/v1/logout') return server.logout()
    if (url.pathname === '/rest/v1/profiles') return server.profiles()
    throw new Error(`unerwartet: ${url.href}`)
  }
  const auth = createAuth({ url: o.url ?? URL_, key: o.key ?? KEY, fetch, storage, tab, page })
  return { auth, storage, tab, page, opened, calls, server }
}

/** angemeldet zurück von Microsoft: Prüfwert liegt vom Start der Anmeldung im Speicher */
const returning = { [`${SESSION_KEY}-code-verifier`]: JSON.stringify('verifier') }
/** auf diesem Gerät schon angemeldet */
const known = (id: string, expiresIn?: number) => ({
  [SESSION_KEY]: JSON.stringify(session(id, expiresIn)),
  [ACCOUNT_KEY]: JSON.stringify(account(id)),
})

beforeEach(() => {
  vi.useFakeTimers()
  // die Bibliothek protokolliert Verbindungsfehler selbst
  vi.spyOn(console, 'error').mockImplementation(() => {})
})
afterEach(() => {
  vi.useRealTimers()
  vi.restoreAllMocks()
})
/** alles abwarten, auch die Wiederholungen der Bibliothek ohne Internet (bis 30 s) */
const settle = () => vi.advanceTimersByTimeAsync(45_000)

describe('Schlüssel', () => {
  it('erkennt geheime Schlüssel', () => {
    expect(isSecretKey('sb_secret_abc')).toBe(true)
    expect(isSecretKey(jwt({ role: 'service_role' }))).toBe(true)
  })
  it('lässt öffentliche Schlüssel und alles andere durch', () => {
    expect(isSecretKey('sb_publishable_abc')).toBe(false)
    expect(isSecretKey(jwt({ role: 'anon' }))).toBe(false)
    expect(isSecretKey('')).toBe(false)
    expect(isSecretKey('a.b.c')).toBe(false)
  })
  it('bricht Start und Build bei geheimem Schlüssel oder falscher Adresse ab', () => {
    const good = { VITE_SUPABASE_URL: URL_, VITE_SUPABASE_PUBLISHABLE_KEY: KEY }
    expect(configProblem(good)).toBeNull()
    expect(configProblem({})).toBeNull()
    expect(configProblem({ ...good, VITE_EGAL: 'sb_secret_abc' })).toMatch(/^VITE_EGAL .*geheimen Schlüssel/)
    expect(configProblem({ ...good, VITE_EGAL: 'sb_secret_abc' })).not.toContain('sb_secret_abc')
    for (const url of [`${URL_}/`, `${URL_}/rest/v1/`, 'ref.supabase.co', 'https://<REF>.supabase.co', 'https://supabase.com/dashboard/project/ref'])
      expect(configProblem({ ...good, VITE_SUPABASE_URL: url })).toMatch(/^VITE_SUPABASE_URL /)
  })
  it('nimmt nur den öffentlichen Schlüssel an, nicht z. B. den geheimen Clientschlüssel von Microsoft', () => {
    const problem = (key: string) => configProblem({ VITE_SUPABASE_URL: URL_, VITE_SUPABASE_PUBLISHABLE_KEY: key })
    expect(problem(jwt({ role: 'anon' }))).toBeNull()
    expect(problem('abc8Q~geheim')).toMatch(/^VITE_SUPABASE_PUBLISHABLE_KEY /)
    expect(problem('abc8Q~geheim')).not.toContain('abc8Q')
  })
  it.each([
    ['ohne Adresse', '', KEY],
    ['ohne Schlüssel', URL_, ''],
    ['mit geheimem Schlüssel', URL_, 'sb_secret_abc'],
  ])('startet %s gar nicht erst', async (_, url, key) => {
    const { auth, calls, opened } = setup({ url, key })
    await auth.start()
    await auth.signIn()
    expect(auth.getState()).toEqual({ status: 'signed-out', problem: 'not-configured' })
    expect([...calls, ...opened]).toEqual([])
  })
})

describe('Anmelden', () => {
  it('zeigt beim ersten Besuch die Anmeldung, ohne den Server zu fragen', async () => {
    const { auth, calls } = setup()
    expect(auth.getState()).toEqual({ status: 'loading' })
    await auth.start()
    await settle()
    expect(auth.getState()).toEqual({ status: 'signed-out' })
    expect(calls).toEqual([])
  })

  it('leitet zu Microsoft weiter und kommt auf die Adresse mit Unterpfad zurück', async () => {
    const { auth, opened, tab } = setup({ href: `${HOME}index.html?x=1#/unit/5.3` })
    await auth.start()
    await auth.signIn()
    expect(opened).toHaveLength(1)
    const to = new URL(opened[0])
    expect(to.origin + to.pathname).toBe(`${URL_}/auth/v1/authorize`)
    expect(Object.fromEntries(to.searchParams)).toMatchObject({
      provider: 'azure',
      redirect_to: HOME,
      scopes: 'email profile',
      prompt: 'select_account',
      code_challenge_method: 's256',
    })
    expect(auth.getState()).toEqual({ status: 'signed-out', busy: true })
    expect([...tab.data.values()]).toEqual(['#/unit/5.3'])
  })

  it.each<[string, Answer, object]>([
    ['kein Internet', offline, { problem: 'unreachable' }],
    ['Projekt pausiert', () => json({}, 540), { problem: 'unreachable', detail: '540' }],
    ['Microsoft in Supabase nicht eingeschaltet', () => json({ external: { azure: false } }), { problem: 'not-configured' }],
    ['falscher Schlüssel', () => json({ message: 'Invalid API key' }, 401), { problem: 'not-configured', detail: '401' }],
  ])('bleibt bei „%s“ auf der Seite und sagt warum', async (_, settings, expected) => {
    const { auth, opened } = setup({ server: { settings } })
    await auth.start()
    await auth.signIn()
    expect(auth.getState()).toEqual({ status: 'signed-out', ...expected })
    expect(opened).toEqual([])
  })

  it('gibt den Knopf wieder frei, wenn man von Microsoft zurückblättert', async () => {
    const { auth } = setup()
    await auth.start()
    await auth.signIn()
    auth.resume()
    expect(auth.getState()).toEqual({ status: 'signed-out' })
  })
})

describe('Rückkehr von Microsoft', () => {
  it('meldet an, räumt die Adresse sofort auf und öffnet die gewünschte Seite', async () => {
    const { auth, page, storage, tab } = setup({
      href: `${HOME}?code=abc`,
      stored: returning,
      tab: { 'spanisch-lernhilfe:route': '#/unit/5.3' },
    })
    const started = auth.start()
    expect(page.href).toBe(`${HOME}#/unit/5.3`)
    expect(auth.getState()).toEqual({ status: 'loading' })
    await started
    expect(auth.getState()).toEqual({ status: 'signed-in', account: account('ana') })
    expect(JSON.parse(storage.getItem(ACCOUNT_KEY)!)).toEqual(account('ana'))
    expect(tab.data.size).toBe(0)
  })

  it('weist ein Konto ab, das die Datenbank nicht zur Schule zählt', async () => {
    const { auth, storage } = setup({ href: `${HOME}?code=abc`, stored: returning, server: { profiles: () => json([]) } })
    await auth.start()
    await settle()
    expect(auth.getState()).toEqual({ status: 'signed-out', problem: 'foreign' })
    expect([...storage.data.keys()]).toEqual([])
  })

  it('erkennt die Ablehnung vor der Kontoanlage', async () => {
    const error = 'error=access_denied&error_code=&error_description=school_account_required'
    const { auth, page, calls } = setup({ href: `${HOME}?${error}#${error}&sb=` })
    await auth.start()
    expect(auth.getState()).toEqual({ status: 'signed-out', problem: 'foreign' })
    expect(page.href).toBe(`${HOME}#/`)
    expect(calls).toEqual([])
  })

  it.each([
    ['error=access_denied&error_description=AADSTS65004%3A+User+declined', { problem: 'cancelled', detail: 'access_denied · AADSTS65004' }],
    ['error=server_error&error_code=unexpected_failure&error_description=Ruf+0800+an', { problem: 'failed', detail: 'server_error · unexpected_failure' }],
    ['error=%3Cb%3E&error_description=x', { problem: 'failed' }],
  ])('zeigt bei %s eine Meldung, aber nie fremden Text aus der Adresse', async (query, expected) => {
    const { auth } = setup({ href: `${HOME}?${query}` })
    await auth.start()
    expect(auth.getState()).toEqual({ status: 'signed-out', ...expected })
  })

  it.each<[string, Partial<Server>, object]>([
    ['Code abgelaufen', { code: () => json({ code: 'flow_state_expired', message: 'x' }, 404) }, { problem: 'failed', detail: 'flow_state_expired' }],
    ['kein Internet beim Anmelden', { code: offline }, { problem: 'unreachable' }],
    ['kein Internet beim Profil', { profiles: offline }, { problem: 'unreachable' }],
    ['Tabelle fehlt', { profiles: () => json({ code: 'PGRST205', message: 'x' }, 404) }, { problem: 'not-configured', detail: 'PGRST205' }],
  ])('sagt bei „%s“, was los ist', async (_, server, expected) => {
    const { auth, storage } = setup({ href: `${HOME}?code=abc`, stored: returning, server })
    void auth.start()
    await settle()
    expect(auth.getState()).toEqual({ status: 'signed-out', ...expected })
    expect(storage.getItem(SESSION_KEY)).toBeNull()
  })

  it('stört eine bestehende Anmeldung nicht, wenn ein alter Link geöffnet wird', async () => {
    for (const query of ['code=alt', 'error=access_denied']) {
      const { auth } = setup({ href: `${HOME}?${query}`, stored: known('ana') })
      await auth.start()
      expect(auth.getState()).toEqual({ status: 'signed-in', account: account('ana') })
    }
  })
})

describe('Angemeldet bleiben', () => {
  it('öffnet sofort, ohne auf den Server zu warten, und frischt den Namen danach auf', async () => {
    const { auth, storage } = setup({
      stored: known('ana'),
      server: { profiles: () => json([{ ...profile('ana'), display_name: 'Ana Neu' }]) },
    })
    void auth.start()
    expect(auth.getState()).toEqual({ status: 'signed-in', account: account('ana') })
    await settle()
    expect(auth.getState()).toEqual({ status: 'signed-in', account: { ...account('ana'), name: 'Ana Neu' } })
    expect(JSON.parse(storage.getItem(ACCOUNT_KEY)!).name).toBe('Ana Neu')
  })

  it.each<[string, Answer]>([
    ['ohne Internet', offline],
    ['bei pausiertem Projekt (540)', () => json({}, 540)],
    ['bei zu vielen Anfragen aus dem Schulnetz (429)', () => json({ code: 'over_request_rate_limit' }, 429)],
    ['bei gesperrtem Projekt (402)', () => json({}, 402)],
  ])('bleibt %s angemeldet, auch wenn die Sitzung erneuert werden müsste', async (_, down) => {
    const { auth, storage } = setup({ stored: known('ana', -60), server: { refresh: down, profiles: down } })
    void auth.start()
    await settle()
    expect(auth.getState()).toEqual({ status: 'signed-in', account: account('ana') })
    expect(storage.getItem(SESSION_KEY)).not.toBeNull()
  })

  it('verlangt eine neue Anmeldung, wenn der Server die Sitzung beendet hat', async () => {
    const { auth, storage } = setup({
      stored: known('ana', -60),
      server: { refresh: () => json({ code: 'refresh_token_not_found', message: 'x' }, 400) },
    })
    void auth.start()
    await settle()
    expect(auth.getState()).toEqual({ status: 'signed-out', problem: 'ended' })
    expect([...storage.data.keys()]).toEqual([])
  })

  it('meldet ab, wenn das Konto auf dem Server gelöscht wurde', async () => {
    const { auth, storage } = setup({ stored: known('ana'), server: { profiles: () => json([]) } })
    void auth.start()
    await settle()
    expect(auth.getState()).toEqual({ status: 'signed-out', problem: 'ended' })
    expect([...storage.data.keys()]).toEqual([])
  })

  it.each([
    ['ohne Sitzung', { [ACCOUNT_KEY]: JSON.stringify(account('ana')) }],
    ['mit beschädigtem Konto', { ...known('ana'), [ACCOUNT_KEY]: '{"id":1}' }],
    ['mit unlesbarem Konto', { ...known('ana'), [ACCOUNT_KEY]: '{' }],
  ])('zeigt %s die Anmeldung', async (_, stored) => {
    const { auth } = setup({ stored, server: { profiles: () => json([]) } })
    await auth.start()
    expect(auth.getState().status).toBe('signed-out')
  })
})

describe('Mehrere Tabs', () => {
  /** ein anderer Tab hat den gemeinsamen Speicher geändert */
  const otherTab = (storage: ReturnType<typeof memory>, entries: Record<string, string>) => {
    storage.data.clear()
    for (const [k, v] of Object.entries(entries)) storage.setItem(k, v)
  }

  it('übernimmt Abmelden und das nächste Konto, ohne selbst etwas am Speicher zu ändern', async () => {
    const { auth, storage, calls } = setup({ stored: known('ana') })
    void auth.start()
    await settle()
    calls.length = 0

    otherTab(storage, returning) // abgemeldet, nächste Anmeldung läuft schon
    auth.sync()
    await settle()
    expect(auth.getState()).toEqual({ status: 'signed-out', problem: 'ended' })
    expect([...storage.data.keys()]).toEqual(Object.keys(returning))

    otherTab(storage, known('ben'))
    auth.sync()
    await settle()
    expect(auth.getState()).toEqual({ status: 'signed-in', account: account('ben') })
    expect(calls).toEqual([])
  })

  it('ändert nichts, solange dasselbe Konto angemeldet oder niemand angemeldet ist', async () => {
    const signedIn = setup({ stored: known('ana') })
    void signedIn.auth.start()
    await settle()
    const before = signedIn.auth.getState()
    signedIn.auth.sync()
    expect(signedIn.auth.getState()).toBe(before)

    const signedOut = setup()
    await signedOut.auth.start()
    await signedOut.auth.signIn()
    signedOut.auth.sync()
    expect(signedOut.auth.getState()).toEqual({ status: 'signed-out', busy: true })
  })

  it('stört eine laufende Anmeldung nicht', async () => {
    const { auth } = setup({ href: `${HOME}?code=abc`, stored: returning })
    const started = auth.start()
    auth.sync()
    expect(auth.getState()).toEqual({ status: 'loading' })
    await started
    expect(auth.getState()).toEqual({ status: 'signed-in', account: account('ana') })
  })
})

describe('Abmelden', () => {
  it('gilt auch dann, wenn der Tab vor dem Aufräumen geschlossen wurde', async () => {
    const { [SESSION_KEY]: leftover } = known('ana')
    const { auth, storage } = setup({ stored: { [SESSION_KEY]: leftover } })
    await auth.start()
    await settle()
    expect(auth.getState()).toEqual({ status: 'signed-out' })
    expect(storage.getItem(SESSION_KEY)).toBeNull()
  })

  it('meldet nur dieses Gerät ab und räumt auf', async () => {
    const { auth, storage, calls } = setup({ stored: known('ana') })
    await auth.start()
    await auth.signOut()
    await settle()
    expect(auth.getState()).toEqual({ status: 'signed-out' })
    expect([...storage.data.keys()]).toEqual([])
    expect(calls).toContain('POST /auth/v1/logout?scope=local')
  })

  it.each([
    ['gültiger', 3600],
    ['abgelaufener', -60],
  ])('geht auch ohne Internet, mit %s Sitzung', async (_, expiresIn) => {
    const { auth, storage } = setup({
      stored: known('ana', expiresIn),
      server: { refresh: offline, logout: offline, profiles: offline },
    })
    void auth.start()
    void auth.signOut()
    await settle()
    expect(auth.getState()).toEqual({ status: 'signed-out' })
    expect([...storage.data.keys()]).toEqual([])
  })
})
