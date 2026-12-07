// Kurze Meldung unten am Bildschirm („Kopiert", „Hinzugefügt").
import { useSyncExternalStore } from 'react'

let message = ''
let timer: ReturnType<typeof setTimeout> | undefined
const listeners = new Set<() => void>()
const emit = () => listeners.forEach((l) => l())

export function toast(text: string) {
  message = text
  emit()
  clearTimeout(timer)
  timer = setTimeout(() => {
    message = ''
    emit()
  }, 1800)
}

export function useToast() {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l)
      return () => {
        listeners.delete(l)
      }
    },
    () => message,
  )
}

export function copyText(text: string) {
  try {
    navigator.clipboard.writeText(text).then(
      () => toast('Kopiert'),
      () => toast('Kopieren nicht möglich'),
    )
  } catch {
    toast('Kopieren nicht möglich')
  }
}
