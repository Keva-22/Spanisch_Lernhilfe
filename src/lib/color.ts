// Farben aus den Daten: Unidades (wie im Buch) und Grammatik-Themen (Textmarker).
import type { CSSProperties } from 'react'
import type { Theme } from '../content/themes.ts'

const channel = (c: number) => {
  const s = c / 255
  return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
}

export function luminance(hex: string): number {
  const n = parseInt(hex.replace('#', ''), 16)
  return 0.2126 * channel((n >> 16) & 255) + 0.7152 * channel((n >> 8) & 255) + 0.0722 * channel(n & 255)
}

/** Textfarbe auf farbigem Grund: die mit dem besseren Kontrast */
function textOn(hex: string): string {
  const l = luminance(hex)
  return 1.05 / (l + 0.05) >= (l + 0.05) / 0.05 ? '#ffffff' : '#000000'
}

/** Unidad: Fläche (--uc) und Schrift darauf (--uc-ink) */
export const unitColors = (hex: string) => ({ '--uc': hex, '--uc-ink': textOn(hex) }) as CSSProperties

/** Thema: Textmarker (--mark), hell und dunkel */
export const markColor = (theme?: Theme) =>
  (theme && { '--mark': `light-dark(${theme.mark.join(', ')})` }) as CSSProperties | undefined
