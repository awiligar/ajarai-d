<script lang="ts">
  import { onMount } from 'svelte'
  import { app, i18n } from '#lib/shared.svelte.ts'
  import EmptyState from '#lib/components/EmptyState.svelte'
  import type { PageData } from './$types'
  import { AcademyPageState } from './state.svelte'

  let pageState = new AcademyPageState(),
    { data }: { data: PageData } = $props()

  const obj = $derived(data as any),
    articles = $derived(obj.articles as App.Article[])

  onMount(() => {
    app.articles = articles
  })
</script>

<svelte:head>
  <title>AjarAI | Academy</title>
</svelte:head>

<main>
  <section class={`${app.articles.length ? 'hero' : 'hero min-h-[calc(100vh-64px)]'}`}>
    <div class="hero-content">
      {#if app.articles.length}
        <ul class="list">
          {#each app.articles as article (article.id)}
            <li class="list-row">{article.title['en-US']}</li>
          {/each}
        </ul>
      {:else}
        <div class="text-center">
          <EmptyState class="inline-block" />
          <h1 class="merriweather mt-10 text-2xl font-bold">{i18n('academy.emptyTitle')}</h1>
          <p class="py-6 text-sm">{i18n('academy.emptyDescription')}</p>
        </div>
      {/if}
    </div>
  </section>
</main>
