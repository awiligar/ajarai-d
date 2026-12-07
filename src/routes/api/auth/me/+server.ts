import { getMe } from '#lib'
import type { RequestHandler } from './$types'

export const GET: RequestHandler = async ({ cookies }) => {
  const token = cookies.get('session') ?? ''
  let user: App.User = { id: '', email: '' }
  if (!!token) {
    const res = await getMe(token)
    user = res.data as App.User
  }
  return Response.json(user)
}