<script lang="ts">
  import { formatNumber } from '#lib/utils/index.ts'
  import { app, i18n } from '#lib/shared.svelte.ts'
  import { onMount } from 'svelte'
  import { PlatformsPageState } from './state.svelte'
  import type { PageData } from './$types'
  import EmptyState from '#lib/components/EmptyState.svelte'

  let pageState = new PlatformsPageState()

  let { data }: { data: PageData } = $props()

  const obj = $derived(data as any),
    platforms = $derived(obj.platforms as App.Platform[])

  onMount(() => {
    app.platforms = platforms
  })
</script>

<svelte:head>
  <title>AjarAI | Platforms</title>
</svelte:head>

<main>
  <section class={`${app.platforms.length ? 'hero' : 'hero min-h-[calc(100vh-64px)]'}`}>
    <div class="hero-content w-full max-w-5xl">
      {#if app.platforms.length}
        <div class="flex w-full flex-wrap gap-1">
          {#each platforms as platform (platform.id)}
            <div class="card max-w-xs border-1 border-base-300 bg-base-100">
              <div class="card-body">
                <button class="card-title link link-hover" onclick={() => pageState.onEditPlatform(platform)}>
                  <span class="merriweather font-semibold">{platform.name}</span>
                </button>
                <div>
                  <div class="badge badge-soft badge-warning">
                    <div class="rating rating-xs">
                      <input type="radio" name={platform.id} class="mask bg-orange-400 mask-star" aria-label="1 star" checked />
                    </div>
                    {platform.rating.score}
                  </div>
                  <a class="link pl-1 text-xs link-hover" href={platform.rating.url} target="_blank" rel="noopener noreferrer" aria-describedby="open-in-new-tab">
                    {`${formatNumber(platform.rating.review_count)} Trustpilot review`}
                  </a>
                </div>
                <div>
                  <p class="line-clamp-3">{platform.tagline['en-US']}</p>
                </div>
                <div class="flex flex-wrap gap-1">
                  {#each platform.work_types as workType}
                    <div class="badge badge-soft badge-xs badge-info">
                      <span class="block first-letter:uppercase">{workType.replaceAll('_', ' ')}</span>
                    </div>
                  {/each}
                </div>
              </div>
            </div>
          {/each}
        </div>
      {:else}
        <div class="text-center">
          <EmptyState class="inline-block" />
          <h1 class="merriweather mt-10 text-2xl font-bold">{i18n('platforms.emptyTitle')}</h1>
          <p class="py-6 text-sm">{i18n('platforms.emptyDescription')}</p>
        </div>
      {/if}
    </div>
  </section>
</main>
