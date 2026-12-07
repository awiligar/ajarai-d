<script lang="ts">
  import { goto } from '$app/navigation'
  import { app, initialPlatform } from '#lib/shared.svelte.ts'
  import Plus from './icons/lucide/Plus.svelte'

  let { navBarActions }: { navBarActions: string[] } = $props()

  const onAddPlatform = () => {
    app.platform = initialPlatform
    goto('/dashboard/platform')
  }
</script>

{#each navBarActions as action}
  {#if action === 'add-platform'}
    <button class="btn btn-soft btn-primary btn-sm" type="button" onclick={onAddPlatform}>
      <Plus class="h-4 w-4" />
      <span>Add platform</span>
    </button>
  {:else if action === 'add-job'}
    <a class="btn btn-soft btn-primary btn-sm" href="/dashboard/job">
      <Plus class="h-4 w-4" />
      <span>Add job</span>
    </a>
  {:else}
    <div></div>
  {/if}
{/each}
