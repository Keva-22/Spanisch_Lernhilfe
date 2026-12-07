import type { CSSProperties } from 'react'
import { textOn } from '../lib/color.ts'

export interface ChipOption {
  id: string
  /** Text auf großen Bildschirmen */
  label: string
  /** Kurztext am Handy */
  short?: string
  color?: string
}

/** Chip-Reihe mit Unidad-Farben (gedrückt = Farbe als Hintergrund) */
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
    <div className="seg" role="group" aria-label={label}>
      {options.map((o) => {
        const style = o.color ? ({ '--uc': o.color, '--uc-ink': textOn(o.color) } as CSSProperties) : undefined
        return (
          <button
            key={o.id}
            type="button"
            className={o.color ? 'chip uc' : 'chip'}
            style={style}
            aria-pressed={value === o.id}
            onClick={() => onChange(o.id)}
          >
            {o.short ? (
              <>
                <span className="lg">{o.label}</span>
                <span className="sm">{o.short}</span>
              </>
            ) : (
              o.label
            )}
          </button>
        )
      })}
    </div>
  )
}
