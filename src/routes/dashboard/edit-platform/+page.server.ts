import { getWorkTypes } from '#lib'
import { app } from '#lib/shared.svelte.ts'
import type { PageServerLoad } from './$types'

export const load: PageServerLoad = async ({ cookies }) => {
  const token = cookies.get('session') ?? ''
  let savedWorkTypes: App.WorkType[] = []
  if (app.workTypes.length) {
    savedWorkTypes = app.workTypes
  } else {
    const res = await getWorkTypes(token)
    savedWorkTypes = res.data
  }
  return { workTypes: savedWorkTypes }
}