<script lang="ts">
  import { formatNumber } from '#lib/utils/index.ts'
  import { PlatformsPageState } from './state.svelte'
  import type { PageData } from './$types'

  let pageState = new PlatformsPageState()

  let { data }: { data: PageData } = $props()

  const obj = $derived(data as any),
    platforms = $derived(obj.platforms as App.Platform[])
</script>

<svelte:head>
  <title>AjarAI | Platforms</title>
</svelte:head>

<header class="navbar">
  <div class="navbar-start"></div>
  <div class="navbar-end">
    <button class="btn" type="button" onclick={pageState.onAddPlatform}>
      <span>Add platform</span>
    </button>
  </div>
</header>
<main>
  <section class="hero">
    <div class="hero-content">
      <div class="flex flex-wrap">
        {#each platforms as platform (platform.id)}
          <div class="card max-w-xs border-1 border-base-300 bg-base-100">
            <div class="card-body">
              <button class="card-title link link-hover" onclick={() => pageState.onEditPlatform(platform)}>
                <span class="merriweather font-semibold">{platform.name}</span>
              </button>
              <div>
                <div class="badge badge-soft badge-warning">
                  <div class="rating rating-xs">
                    <input type="radio" name="rating-1" class="mask bg-orange-400 mask-star" aria-label="1 star" checked />
                  </div>
                  {platform.rating.score}
                </div>
                <a class="link pl-1 text-xs link-hover" href={platform.rating.url} target="_blank" rel="noopener noreferrer" aria-describedby="open-in-new-tab">
                  {`${formatNumber(platform.rating.review_count)} Trustpilot review`}
                </a>
              </div>
              <p class="line-clamp-3 text-sm">{platform.tagline['en-US']}</p>
              <div class="flex flex-wrap gap-1">
                {#each platform.work_types as workType}
                  <div class="badge badge-soft badge-xs badge-info">
                    <span class="first-letter:uppercase">{workType.replaceAll('_', ' ')}</span>
                  </div>
                {/each}
              </div>
            </div>
          </div>
        {/each}
      </div>
    </div>
  </section>
</main>
