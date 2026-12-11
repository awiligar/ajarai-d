import { getAcademyArticles } from '#lib'
import { app } from '#lib/shared.svelte.ts'
import type { PageServerLoad } from './$types'

export const load: PageServerLoad = async ({ cookies }) => {
  const token = cookies.get('session') ?? ''
  let savedArticles: App.Article[] = []
  if (app.articles.length) {
    savedArticles = app.articles
  } else {
    const res = await getAcademyArticles(token)
    savedArticles = res.data!
  }
  return { articles: savedArticles }
}