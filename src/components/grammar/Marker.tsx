import type { ReactNode } from 'react'
import { themeOfUnit } from '../../content/index.ts'
import { markColor } from '../../lib/color.ts'

/** Textmarker in der Farbe des Themas, zu dem die Einheit gehört (Vergangenheit ist überall orange …) */
export default function Marker({ unit, children }: { unit: string; children: ReactNode }) {
  return (
    <span className="marker" style={markColor(themeOfUnit(unit))}>
      {children}
    </span>
  )
}
