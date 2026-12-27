import type { CSSProperties } from 'react'
import { textOn } from '../lib/color.ts'

export interface ChipOption {
  id: string
  label: string
  /** Kurztext auf dem Reiter (der volle Text erscheint als Hinweis) */
  short?: string
  color?: string
}

const colors = (o?: ChipOption) =>
  o?.color ? ({ '--uc': o.color, '--uc-ink': textOn(o.color) } as CSSProperties) : undefined

/** Register: Reiter in den Unidad-Farben (gewählt = Farbe als Hintergrund und als Linie darunter) */
export default function UnitChips({
  options,
  value,
  onChange,
  label,
}: {
  options: ChipOption[]
  value: string
  onChange: (id: string) => void
  label: string
}) {
  return (
    <div className="register no-print" role="group" aria-label={label} style={colors(options.find((o) => o.id === value))}>
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          style={colors(o)}
          title={o.short && o.label}
          aria-pressed={value === o.id}
          onClick={() => onChange(o.id)}
        >
          {o.short ?? o.label}
        </button>
      ))}
    </div>
  )
}
