import { getArticles } from '#lib'
import { app } from '#lib/shared.svelte.ts'
import type { PageServerLoad } from './$types'

export const load: PageServerLoad = async ({ cookies }) => {
  const token = cookies.get('session') ?? ''
  let savedPosts: App.Article[] = []
  if (app.posts.length) {
    savedPosts = app.posts
  } else {
    const res = await getArticles(token)
    savedPosts = res.data!
  }
  return { posts: savedPosts }
}