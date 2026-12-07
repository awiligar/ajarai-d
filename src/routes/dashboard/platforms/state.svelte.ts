import { app } from "#lib/shared.svelte.ts"
import { goto } from "$app/navigation"

export class PlatformsPageState {
  onEditPlatform = (platfrom: App.Platform) => {
    app.platform = platfrom
    goto('/dashboard/edit-platform')
  }
}