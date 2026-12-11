import { getTags } from '#lib'
import { app } from '#lib/shared.svelte.ts'
import type { PageServerLoad } from './$types'

export const load: PageServerLoad = async ({ cookies }) => {
  const token = cookies.get('session') ?? ''
  let savedTags: App.Tag[] = []
  if (app.tags.length) {
    savedTags = app.tags
  } else {
    const res = await getTags(token)
    savedTags = res.data!
  }
  return { tags: savedTags }
}