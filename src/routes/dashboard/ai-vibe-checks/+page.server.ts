import { getAiVibeChecks } from '#lib'
import { app } from '#lib/shared.svelte.ts'
import type { PageServerLoad } from './$types'

export const load: PageServerLoad = async ({ cookies }) => {
  const token = cookies.get('session') ?? ''
  let savedChecks: App.AiVibeCheck[] = []
  if (app.checks.length) {
    savedChecks = app.checks
  } else {
    const res = await getAiVibeChecks(token)
    savedChecks = res.data!
  }
  return { checks: savedChecks }
}