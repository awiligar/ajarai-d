<script lang="ts">
  import { i18n } from '#lib/shared.svelte.ts'
  import Check from './icons/lucide/Check.svelte'

  let { checking, status, onCheck }: { checking: boolean; status: string; onCheck: () => void } = $props()
</script>

{#if checking}
  <button class="btn btn-xs">
    <span class="loading loading-xs loading-spinner"></span>
    <span>{i18n('landing.checking')}</span>
  </button>
{:else}
  <button class="btn btn-xs" class:btn-success={status === 'ok'} onclick={onCheck}>
    {#if status === 'ok'}
      <Check class="h-[1em]" />
      <span>{`${i18n('landing.statusPrefix')} ${status}`}</span>
    {:else}
      <span>{i18n('landing.checkHealth')}</span>
    {/if}
  </button>
{/if}
