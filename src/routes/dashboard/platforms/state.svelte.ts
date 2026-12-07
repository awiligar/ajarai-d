import { app, initialPlatform } from "#lib/shared.svelte.ts"
import { goto } from "$app/navigation"

export class PlatformsPageState {
  onAddPlatform = () => {
    app.platform = initialPlatform
    goto('/dashboard/platform')
  }

  onEditPlatform = (platfrom: App.Platform) => {
    app.platform = platfrom
    goto('/dashboard/edit-platform')
  }
}