import { fetchAddAiVibeCheck } from '#lib/fetchers/index.ts'
import { addToast, app, initialAiVibeCheck } from '#lib/shared.svelte.ts'
import { slugify } from '#lib/utils/index.ts'
import { goto } from '$app/navigation'

export class AiVibeCheckPageState {
  readonly imageUrlPrefix = 'https://ajarai.my.id/ai-vibe-checks/'

  saving = $state(false)
  slug = $derived(slugify(app.check.title['en-US']))

  onSubmit = async (event: SubmitEvent & { currentTarget: HTMLFormElement }) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    this.saving = true
    app.check.slug = formData.get('ai_vibe_check_generated_slug') as string
    if (!!app.check.image_url) {
      const imageUrl = formData.get('ai_vibe_check_image_url') as string
      app.check.image_url = `${this.imageUrlPrefix}${imageUrl}`
    }
    const res = await fetchAddAiVibeCheck(app.check)
    if (res.error) {
      addToast({ message: res.error })
      goto('/dashboard/ai-vibe-checks')
      return
    }
    addToast({ message: res.message })
    this.saving = false
    app.check = initialAiVibeCheck
    goto('/dashboard/ai-vibe-checks')
  }
}