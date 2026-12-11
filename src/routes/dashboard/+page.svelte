<script lang="ts">
  import HealthCheck from '#lib/components/HealthCheck.svelte'
  import ExternalLink from '#icons/lucide/ExternalLink.svelte'
  import { i18n } from '#lib/shared.svelte.ts'
  import type { PageData } from './$types'
  import { DashboardPageState } from './state.svelte'

  let pageState = new DashboardPageState(),
    { data }: { data: PageData } = $props()

  const obj = $derived(data as any),
    showHealthCheck = $derived(obj.showHealthCheck as boolean)
</script>

<svelte:head>
  <title>AjarAI | Dashboard</title>
</svelte:head>

<main>
  <section class="hero min-h-[calc(100vh-64px)]">
    <div class="hero-content">
      <div class="max-w-3xl text-center">
        <h1 class="merriweather text-3xl font-bold">{i18n('dashboard.heading')}</h1>
        <p class="py-6">{i18n('dashboard.instruction')}</p>
        {#if showHealthCheck}
          <HealthCheck checking={pageState.checking} status={pageState.status} onCheck={pageState.onCheck} />
          <a class="btn btn-xs" href="https://api.ajarai.my.id/healthz" target="_blank" rel="noopener noreferrer" aria-describedby="open-in-new-tab">
            <span>{i18n('landing.wakeServer')}</span>
            <ExternalLink class="h-[1em]" />
          </a>
        {/if}
      </div>
    </div>
  </section>
</main>
