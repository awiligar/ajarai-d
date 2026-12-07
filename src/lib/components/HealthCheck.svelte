<script lang="ts">
  import Check from './icons/lucide/Check.svelte'

  let { checking, status, onCheck }: { checking: boolean; status: string; onCheck: () => void } = $props()
</script>

{#if checking}
  <button class="btn btn-xs">
    <span class="loading loading-xs loading-spinner"></span>
    <span>Checking</span>
  </button>
{:else}
  <button class="btn btn-xs" class:btn-success={status === 'ok'} onclick={onCheck}>
    {#if status === 'ok'}
      <Check class="h-[1em]" />
      <span>Status was {status}</span>
    {:else}
      <span>Check health</span>
    {/if}
  </button>
{/if}
