<script lang="ts">
  import { goto } from '$app/navigation'
  import { app, initialPlatform } from '#lib/shared.svelte.ts'
  import Lock from './icons/lucide/Lock.svelte'
  import Plus from './icons/lucide/Plus.svelte'

  let { navBarActions }: { navBarActions: string[] } = $props()

  const onAddPlatform = () => {
    app.platform = initialPlatform
    goto('/dashboard/platform')
  }
</script>

{#each navBarActions as action}
  {#if action === 'add-academy-article'}
    <div class="tooltip tooltip-left" data-tip="Add academy article">
      <a class="btn btn-square btn-soft btn-primary" type="button" href="/dashboard/add-academy-article">
        <Plus class="h-6 w-6" />
      </a>
    </div>
  {:else if action === 'add-platform'}
    <button class="btn btn-soft btn-primary btn-sm" type="button" onclick={onAddPlatform}>
      <Plus class="h-4 w-4" />
      <span>Add platform</span>
    </button>
  {:else if action === 'add-ai-vibe-check'}
    <div class="tooltip tooltip-left" data-tip="Add AI vibe check">
      <a class="btn btn-square btn-soft btn-primary" type="button" href="/dashboard/ai-vibe-check">
        <Plus class="h-6 w-6" />
      </a>
    </div>
  {:else if action === 'add-job'}
    <a class="btn btn-soft btn-primary btn-sm" href="/dashboard/job">
      <Plus class="h-4 w-4" />
      <span>Add job</span>
    </a>
  {:else if action === 'schema-version'}
    <div class="tooltip tooltip-left w-20" data-tip="Schema version">
      <label class="input input-sm" for="schema_version">
        <Lock class="h-[1em] opacity-50" />
        <input id="schema_version" name="schema_version" class="text-base-content/50" type="text" readonly bind:value={app.article.schema_version} />
      </label>
    </div>
  {:else}
    <div></div>
  {/if}
{/each}
