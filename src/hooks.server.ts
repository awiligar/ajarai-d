import { redirect } from '@sveltejs/kit'
import type { Handle } from '@sveltejs/kit/hooks'

export const handle: Handle = async ({ event, resolve }) => {
  const { pathname } = event.url

  const hasSession = Boolean(event.cookies.get('session'))

  const isDashboard = pathname === '/dashboard' || pathname.startsWith('/dashboard/')
  const isLanding = pathname === '/'

  if (isDashboard && !hasSession) {
    redirect(303, '/')
  }

  if (isLanding && hasSession) {
    redirect(303, '/dashboard')
  }

  return resolve(event)
}