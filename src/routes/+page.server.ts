import { requestMagicLink } from '#lib'
import type { Actions } from './$types'

export const actions = {
  default: async ({ request }) => {
    const data = await request.formData()
    const email = data.get('email')
    await requestMagicLink(`${email}`)
  }
} satisfies Actions