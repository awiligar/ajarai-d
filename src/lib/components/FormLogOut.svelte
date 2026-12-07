<script lang="ts">
  import { enhance } from '$app/forms'
  import { goto } from '$app/navigation'
  import LogOut from './icons/lucide/LogOut.svelte'

  let pending = $state(false)
</script>

<form
  class="flex"
  action="/api/auth/logout"
  method="POST"
  use:enhance={() =>
    async ({ update }) => {
      pending = true
      await update({ navigate: false })
      goto('/')
    }}
>
  <button class="flex-1 cursor-pointer text-start text-error" type="submit">
    {#if pending}
      <span class="loading loading-xs loading-spinner"></span>
      <span class="pl-2">Logging out</span>
    {:else}
      <LogOut class="inline-block h-4 w-4" />
      <span class="pl-2">Log out</span>
    {/if}
  </button>
</form>
