import { logOut } from '#lib'
import type { RequestHandler } from './$types'

export const POST: RequestHandler = async ({ cookies }) => {
  const token = cookies.get('session') ?? ""
  const res = await logOut(token)
  cookies.delete('session')
  return Response.json(res)
}