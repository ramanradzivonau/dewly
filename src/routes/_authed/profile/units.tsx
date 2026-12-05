import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useState } from 'react'

import { FormError, FormScreen } from '@/components/FormScreen'
import { CheckIcon } from '@/components/icons'
import { Button } from '@/components/ui/Button'
import { profileQuery, useUpdateProfile } from '@/features/profile/api'
import type { Units } from '@/features/units/units'

export const Route = createFileRoute('/_authed/profile/units')({
  loader: ({ context }) => context.queryClient.ensureQueryData(profileQuery(context.user.id)),
  component: UnitsScreen,
})

const systems: { value: Units; label: string; examples: string }[] = [
  { value: 'metric', label: 'Metric', examples: 'cm · °C' },
  { value: 'imperial', label: 'Imperial', examples: 'in · °F' },
]

/** Metric or imperial for plant height, pot size and room temperatures. */
function UnitsScreen() {
  const { user } = Route.useRouteContext()
  const navigate = useNavigate()
  const { data: profile } = useSuspenseQuery(profileQuery(user.id))
  const [units, setUnits] = useState<Units>(profile.units)
  const save = useUpdateProfile(user.id)

  return (
    <FormScreen
      back={{ to: '/profile', label: 'Back to Profile' }}
      title="Unit system"
      subtitle="Applies to plant height, pot size and temperatures. Fertilizer doses stay in ml and g."
      onSubmit={(e) => {
        e.preventDefault()
        save.mutate({ units }, { onSuccess: () => navigate({ to: '/profile', replace: true }) })
      }}
      bottomBar={
        <Button type="submit" loading={save.isPending}>
          Save
        </Button>
      }
    >
      <div role="radiogroup" aria-label="Unit system" className="flex flex-col gap-3">
        {systems.map((s) => {
          const selected = s.value === units
          return (
            <button
              key={s.value}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => setUnits(s.value)}
              className={`flex items-center gap-4 rounded-lg border-2 bg-surface p-5 text-left ${
                selected ? 'border-primary' : 'border-border'
              }`}
            >
              <span className="flex flex-1 flex-col gap-1.5">
                <span className="text-body-strong font-extrabold text-primary">{s.label}</span>
                <span className="text-field-label font-medium text-ink-subtle">{s.examples}</span>
              </span>
              <span
                aria-hidden
                className={`flex size-7 shrink-0 items-center justify-center rounded-pill border-2 ${
                  selected
                    ? 'border-primary bg-primary text-on-primary'
                    : 'border-border-strong bg-surface text-transparent'
                }`}
              >
                <CheckIcon width={14} height={14} />
              </span>
            </button>
          )
        })}
      </div>
      <FormError message={save.error ? 'Couldn’t save. Try again.' : null} />
    </FormScreen>
  )
}
