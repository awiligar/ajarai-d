import { getHealthCheck } from '#lib'
import type { PageServerLoad } from './$types'

export const load: PageServerLoad = async () => {
  const showHealthCheck = getHealthCheck()
  return { showHealthCheck }
}