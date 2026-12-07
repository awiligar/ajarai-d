import { addTag } from '#lib'
import type { RequestHandler } from './$types'

export const POST: RequestHandler = async ({ cookies, request }) => {
  const token = cookies.get('session') ?? ''
  const tag: App.Tag = await request.json()
  const res = await addTag(tag, token)
  return Response.json(res)
}
