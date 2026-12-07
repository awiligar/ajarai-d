import { addWorkType } from '#lib'
import type { RequestHandler } from './$types'

export const POST: RequestHandler = async ({ cookies, request }) => {
  const token = cookies.get('session') ?? ''
  const workType: App.WorkType = await request.json()
  const res = await addWorkType(workType, token)
  return Response.json(res)
}