<script lang="ts">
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
      <span>Status was {status}</span>
    {:else}
      <span>Check health</span>
    {/if}
  </button>
{/if}
