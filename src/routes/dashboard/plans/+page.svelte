<script lang="ts">
  import { onMount } from 'svelte'
  import { app, i18n } from '#lib/shared.svelte.ts'
  import EmptyState from '#lib/components/EmptyState.svelte'
  import type { PageData } from './$types'
  import { PlansPageState } from './state.svelte'

  let pageState = new PlansPageState()

  let { data }: { data: PageData } = $props()

  const obj = $derived(data as any),
    platforms = $derived(obj.platforms as App.Platform[])

  onMount(() => {
    app.platforms = platforms
  })
</script>

<main>
  <section class={`${app.plans.length ? 'hero' : 'hero min-h-[calc(100vh-64px)]'}`}>
    <div class="hero-content">
      {#if app.plans.length}
        <ul class="list">
          {#each app.plans as plan (plan.id)}
            <li class="list-row">{plan.name['en-US']}</li>
          {/each}
        </ul>
      {:else}
        <div class="text-center">
          <EmptyState class="inline-block" />
          <h1 class="merriweather mt-10 text-2xl font-bold">{i18n('plans.emptyTitle')}</h1>
          <p class="py-6 text-sm">{i18n('plans.emptyDescription')}</p>
        </div>
      {/if}
    </div>
  </section>
</main>
