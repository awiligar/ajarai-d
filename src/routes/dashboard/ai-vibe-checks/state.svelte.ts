import { fetchPublishAiVibeCheck } from "#lib/fetchers/index.ts"
import { formatDate, unfocusCurrentElement } from "#lib/utils/index.ts"
import { addToast, app } from "#lib/shared.svelte.ts"

export class AiVibeCheckPageState {
  selectedId = $state('')
  pending = $state(false)

  onPublish = async (id: string) => {
    if (this.pending) return
    this.selectedId = id
    unfocusCurrentElement()
    this.pending = true
    const res = await fetchPublishAiVibeCheck({ id })
    if (res.error) {
      addToast({ message: res.error })
      return
    } else {
      addToast({ message: res.message })
      const findIndex = app.checks.findIndex((check) => check.id === id)
      if (findIndex !== -1) app.checks[findIndex] = res.data!
    }
    this.pending = false
  }

  getDate = (check: App.AiVibeCheck): string => {
    const date = !!check.published_at ? check.published_at : check.created_at
    return date
  }

  onPublished = (date: string) => {
    addToast({ message: `Published at ${formatDate(date)}` })
  }
}