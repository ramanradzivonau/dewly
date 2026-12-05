import { useId } from 'react'

import { lengthUnit, readLength, showLength, type Units } from '@/features/units/units'

type NumberSliderProps = {
  label: string
  /** Always cm; shown and typed in the user's unit. */
  value: number | null
  onChange: (value: number | null) => void
  units: Units
  /** In cm. */
  max: number
  error?: string
}

/**
 * Big length field with a slider under it (pot diameter, height). Empty means "not set".
 * The value stays in cm and changes only when the user types or drags, so an untouched
 * field never drifts through inch rounding.
 */
export function NumberSlider({ label, value, onChange, units, max, error }: NumberSliderProps) {
  const id = useId()
  const errorId = `${id}-error`
  const unit = lengthUnit(units)
  const shown = value == null ? null : showLength(value, units)
  const shownMax = showLength(max, units)
  const set = (typed: number | null) => onChange(typed ? readLength(typed, units) : null)

  return (
    <div className="flex flex-col gap-2.5">
      <label htmlFor={id} className="text-body font-bold text-ink">
        {label}
      </label>
      <div className="flex items-center justify-center gap-2.5">
        <input
          id={id}
          type="number"
          inputMode="numeric"
          min={1}
          max={shownMax}
          value={shown ?? ''}
          placeholder="—"
          onChange={(e) => set(e.target.value === '' ? null : Number(e.target.value))}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className="min-h-14 w-28 rounded-md bg-primary-soft text-center text-section text-primary outline-none placeholder:text-ink-subtle focus:ring-2 focus:ring-primary aria-invalid:ring-2 aria-invalid:ring-danger"
        />
        <span className="text-body-strong text-primary">{unit}</span>
      </div>
      <input
        type="range"
        min={0}
        max={shownMax}
        value={shown ?? 0}
        onChange={(e) => set(Number(e.target.value) || null)}
        aria-label={`${label} in ${unit}`}
        className="w-full accent-primary"
      />
      {error && (
        <p id={errorId} className="text-center text-caption text-danger">
          {error}
        </p>
      )}
    </div>
  )
}
