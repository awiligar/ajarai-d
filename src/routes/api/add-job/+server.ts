import { addJob } from '#lib'
import type { RequestHandler } from './$types'

export const POST: RequestHandler = async ({ cookies, request }) => {
  const token = cookies.get('session') ?? ''
  const job: App.Job = await request.json()
  const res = await addJob(job, token)
  return Response.json(res)
}
