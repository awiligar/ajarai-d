import { getPlatforms } from '#lib'
import { app } from '#lib/shared.svelte.ts'
import type { PageServerLoad } from './$types'

export const load: PageServerLoad = async ({ cookies }) => {
  const token = cookies.get('session') ?? ''
  let savedPlatforms: App.Platform[] = []
  if (app.platforms.length) {
    savedPlatforms = app.platforms
  } else {
    const res = await getPlatforms(token)
    savedPlatforms = res.data!
  }
  return { platforms: savedPlatforms }
}