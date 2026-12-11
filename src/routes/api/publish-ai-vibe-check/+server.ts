import { publishAiVibeCheck } from '#lib'
import type { RequestHandler } from './$types'

export const POST: RequestHandler = async ({ cookies, request }) => {
  const token = cookies.get('session') ?? ''
  const { id }: { id: string } = await request.json()
  const res = await publishAiVibeCheck(id, token)
  return Response.json(res)
}
