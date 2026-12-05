import { useQuery } from '@tanstack/react-query'
import { useRouteContext } from '@tanstack/react-router'

import { profileQuery } from '@/features/profile/api'

import type { Units } from './units'

/** The signed-in user's unit system from their profile; metric until it loads. */
export function useUnits(): Units {
  const { user } = useRouteContext({ from: '/_authed' })
  return useQuery(profileQuery(user.id)).data?.units ?? 'metric'
}
