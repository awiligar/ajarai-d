import { getVerify } from '#lib'
import type { PageServerLoad } from './$types'

export const load: PageServerLoad = async ({ url, cookies }) => {
  const token = url.searchParams.get('token') ?? ''
  let sessionToken = ''
  if (!!token) {
    const res = await getVerify(token)
    sessionToken = !!res.data.session_token ? res.data.session_token : token
    cookies.set('session', sessionToken)
  }
  return { token: sessionToken }
}