import { getHealth } from '#lib'
import type { RequestHandler } from './$types'

export const GET: RequestHandler = async () => {
  const res = await getHealth()
  return Response.json(res)
}