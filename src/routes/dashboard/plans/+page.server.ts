import { getPlans } from '#lib'
import { app } from '#lib/shared.svelte.ts'
import type { PageServerLoad } from './$types'

export const load: PageServerLoad = async ({ cookies }) => {
  const token = cookies.get('session') ?? ''
  let savedPlans: App.Plan[] = []
  if (app.plans.length) {
    savedPlans = app.plans
  } else {
    const res = await getPlans(token)
    savedPlans = res.data!
  }
  return { plans: savedPlans }
}