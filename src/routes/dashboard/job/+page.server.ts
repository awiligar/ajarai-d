import { getPlatforms, getTags, getWorkTypes } from '#lib'
import { app } from '#lib/shared.svelte.ts'
import type { PageServerLoad } from './$types'

export const load: PageServerLoad = async ({ cookies }) => {
  const token = cookies.get('session') ?? ''
  let savedWorkTypes: App.WorkType[] = []
  let savedPlatforms: App.Platform[] = []
  let savedTags: App.Tag[] = []
  if (app.platforms.length) {
    savedPlatforms = app.platforms
  } else {
    const res = await getPlatforms(token)
    savedPlatforms = res.data!
  }
  if (app.workTypes.length) {
    savedWorkTypes = app.workTypes
  } else {
    const res = await getWorkTypes(token)
    savedWorkTypes = res.data
  }
  if (app.tags.length) {
    savedTags = app.tags
  } else {
    const res = await getTags(token)
    savedTags = res.data!
  }
  return { workTypes: savedWorkTypes, platforms: savedPlatforms, tags: savedTags }
}