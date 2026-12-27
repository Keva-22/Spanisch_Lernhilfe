// Schlüssel-Prüfung für den Login – auch von vite.config.ts benutzt, darum ohne Browser- und React-Teile.

/** Geheime Supabase-Schlüssel umgehen alle Zugriffsregeln und dürfen nie ins Frontend. */
export function isSecretKey(key: string): boolean {
  if (key.startsWith('sb_secret_')) return true
  // alte Schreibweise: Token, dessen Mittelteil die Rolle verrät
  try {
    return JSON.parse(atob(key.split('.')[1])).role === 'service_role'
  } catch {
    return false
  }
}

/** Prüft die Werte aus .env bzw. den GitHub-Variablen; bei einem Text brechen Start und Build damit ab. */
export function configProblem(env: Record<string, string>): string | null {
  const secret = Object.keys(env).find((name) => isSecretKey(env[name]))
  if (secret) {
    return `${secret} enthält einen geheimen Schlüssel – er käme öffentlich ins Internet. Nimm den „Publishable key“ (sb_publishable_…).`
  }
  const url = env.VITE_SUPABASE_URL
  if (url && (!/^https?:\/\/[\w.-]+(:\d+)?$/.test(url) || url.includes('supabase.com'))) {
    return 'VITE_SUPABASE_URL muss so aussehen: https://abcdefghijklmnopqrst.supabase.co (ohne / und ohne Text dahinter).'
  }
  const key = env.VITE_SUPABASE_PUBLISHABLE_KEY
  // eyJ… = öffentlicher Schlüssel in alter Schreibweise („anon“)
  if (key && !/^(sb_publishable_|eyJ)/.test(key)) {
    return 'VITE_SUPABASE_PUBLISHABLE_KEY muss mit sb_publishable_ beginnen („Publishable key“ in den Supabase-Einstellungen).'
  }
  return null
}
