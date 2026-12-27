// Der Login im Browser: eine Instanz für die ganze Seite und der Hook dazu. Logik und Tests: auth.ts
import { useSyncExternalStore } from 'react'
import { createAuth, type AuthEnv } from './auth.ts'

/** Browser-Speicher; ist er gesperrt (z. B. alle Cookies blockiert), gilt alles nur bis zum Neuladen */
function usable(get: () => Storage): AuthEnv['storage'] {
  try {
    const store = get()
    store.setItem('spanisch-lernhilfe:probe', '')
    store.removeItem('spanisch-lernhilfe:probe')
    return store
  } catch {
    const data = new Map<string, string>()
    return {
      getItem: (k) => data.get(k) ?? null,
      setItem: (k, v) => void data.set(k, v),
      removeItem: (k) => void data.delete(k),
    }
  }
}

export const auth = createAuth({
  url: import.meta.env.VITE_SUPABASE_URL ?? '',
  key: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ?? '',
  fetch: (input, init) => fetch(input, init),
  storage: usable(() => localStorage),
  tab: usable(() => sessionStorage),
  page: {
    get href() {
      return location.href
    },
    replace: (url) => history.replaceState(null, '', url),
    open: (url) => location.assign(url),
  },
})

export const useAuth = () => useSyncExternalStore(auth.subscribe, auth.getState)
