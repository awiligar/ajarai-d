import { editPlatform } from '#lib'
import type { RequestHandler } from './$types'

export const POST: RequestHandler = async ({ cookies, request }) => {
  const token = cookies.get('session') ?? ''
  const platform: App.Platform = await request.json()
  const res = await editPlatform(platform, token)
  return Response.json(res)
}
