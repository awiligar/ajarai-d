<script lang="ts">
  import { onMount } from 'svelte'
  import { app, i18n } from '#lib/shared.svelte.ts'
  import EmptyState from '#lib/components/EmptyState.svelte'
  import type { PageData } from './$types'
  import { PostsPageState } from './state.svelte'

  let pageState = new PostsPageState(),
    { data }: { data: PageData } = $props()

  const obj = $derived(data as any),
    posts = $derived(obj.posts as App.Article[])

  onMount(() => {
    app.posts = posts
  })
</script>
<svelte:head>
<title>AjarAI | Posts</title>
</svelte:head>


<main>
  <section class={`${app.posts.length ? 'hero' : 'hero min-h-[calc(100vh-64px)]'}`}>
    <div class="hero-content">
      {#if app.posts.length}
        <ul class="list">
          {#each app.posts as article (article.id)}
            <li class="list-row">{article.title['en-US']}</li>
          {/each}
        </ul>
      {:else}
        <div class="text-center">
          <EmptyState class="inline-block" />
          <h1 class="merriweather mt-10 text-2xl font-bold">{i18n('posts.emptyTitle')}</h1>
          <p class="py-6 text-sm">{i18n('posts.emptyDescription')}</p>
        </div>
      {/if}
    </div>
  </section>
</main>
