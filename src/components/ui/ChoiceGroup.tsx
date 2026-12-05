import type { ReactNode } from 'react'

import { CheckIcon } from '@/components/icons'

/** A small picture over a tinted tile; colors are `var(--color-…)` tokens. */
export type Art = { tile: string; shapes: readonly { d: string; fill: string }[] }

export type Choice<T extends string> = { value: T; label: string; hint?: string; art?: Art }

type ChoiceGroupProps<T extends string> = {
  label: string
  options: readonly Choice<T>[]
  value: T
  onChange: (value: T) => void
  /** Grid columns; `grid-cols-*` class. */
  columns?: string
  /** `tile` is a two-line option, `compact` a single short label (window directions). */
  size?: 'tile' | 'compact'
}

/** Single-choice options drawn as tiles: primary ring and soft fill when selected. */
export function ChoiceGroup<T extends string>({
  label,
  options,
  value,
  onChange,
  columns = 'grid-cols-2',
  size = 'tile',
}: ChoiceGroupProps<T>) {
  return (
    <div role="radiogroup" aria-label={label} className={`grid gap-2 ${columns}`}>
      {options.map((option) => {
        const selected = option.value === value
        if (option.art) {
          return (
            <button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onChange(option.value)}
              className={`relative flex flex-col gap-1.5 rounded-md border-2 bg-surface p-1.5 pb-2.5 text-ink ${
                selected ? 'border-primary' : 'border-border'
              }`}
            >
              <span
                className="flex h-18 items-center justify-center rounded-sm"
                style={{ background: option.art.tile }}
              >
                <svg width="80" height="60" viewBox="0 0 80 60" aria-hidden="true">
                  {option.art.shapes.map((s, i) => (
                    <path key={i} d={s.d} fill={s.fill} />
                  ))}
                </svg>
              </span>
              <span className="text-center text-caption font-extrabold">{option.label}</span>
              {selected && (
                <span
                  aria-hidden="true"
                  className="absolute top-2.5 right-2.5 flex size-5.5 items-center justify-center rounded-pill bg-primary text-on-primary"
                >
                  <CheckIcon width={12} height={12} strokeWidth={3.4} />
                </span>
              )}
            </button>
          )
        }
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(option.value)}
            className={`flex flex-col justify-center gap-0.5 border-2 text-ink ${
              size === 'tile'
                ? 'min-h-16 rounded-md px-3 py-2 text-left'
                : 'min-h-11 rounded-sm text-center'
            } ${selected ? 'border-primary bg-primary-soft' : 'border-border bg-surface'}`}
          >
            <span className={size === 'tile' ? 'text-field-label font-extrabold' : 'text-caption'}>
              {option.label}
            </span>
            {option.hint && <span className="text-caption text-ink-subtle">{option.hint}</span>}
          </button>
        )
      })}
    </div>
  )
}

/** iOS-style on/off switch with a visible label. */
export function Switch({
  label,
  checked,
  onChange,
}: {
  label: ReactNode
  checked: boolean
  onChange: (checked: boolean) => void
}) {
  return (
    <label className="flex min-h-12 items-center justify-between gap-3">
      <span className="text-body font-semibold text-ink">{label}</span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative h-8 w-13 shrink-0 rounded-pill transition-colors ${checked ? 'bg-primary' : 'bg-border-strong'}`}
      >
        <span
          className={`absolute top-1 size-6 rounded-pill bg-surface transition-[left] ${checked ? 'left-6' : 'left-1'}`}
        />
      </button>
    </label>
  )
}
