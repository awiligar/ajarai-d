import { addAiVibeCheck } from '#lib'
import type { RequestHandler } from './$types'

export const POST: RequestHandler = async ({ cookies, request }) => {
  const token = cookies.get('session') ?? ''
  const aiVibeCheck: App.AiVibeCheck = await request.json()
  const res = await addAiVibeCheck(aiVibeCheck, token)
  return Response.json(res)
}
