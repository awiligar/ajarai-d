<script lang="ts">
  import EmptyState from '#lib/components/EmptyState.svelte'
  import RelativeTime from '#lib/components/RelativeTime.svelte'
  import { app, i18n } from '#lib/shared.svelte.ts'
  import { onMount } from 'svelte'
  import type { PageData } from './$types'

  let { data }: { data: PageData } = $props()

  const obj = $derived(data as any),
    platforms = $derived(obj.platforms as App.Platform[]),
    jobs = $derived(obj.jobs as App.Job[])

  onMount(() => {
    app.platforms = platforms
    app.jobs = jobs
  })
</script>

<svelte:head>
  <title>AjarAI | Jobs</title>
</svelte:head>

<main>
  <section class={`${app.jobs.length ? 'hero' : 'hero min-h-[calc(100vh-64px)]'}`}>
    <div class="hero-content w-full max-w-5xl">
      {#if app.jobs.length}
        <div class="flex w-full flex-wrap">
          {#each app.jobs as job (job.id)}
            <div class="card max-w-xs border-1 border-base-300 bg-base-100">
              <div class="card-body">
                <header class="flex items-center justify-between gap-2">
                  <div>
                    <h3 class="merriweather font-semibold">{job.title['en-US']}</h3>
                  </div>
                  <div>
                    <div class="text-end whitespace-nowrap">
                      <p class="text-xs leading-1">
                        <strong class="text-lg text-info">{job.pay_max}</strong>{` `}{job.pay_currency}
                        <br />
                        <span><small>{job.pay_unit}</small></span>
                      </p>
                    </div>
                  </div>
                </header>
                <p class="text-sm text-base-content/80">
                  {platforms.filter((v) => v.id === job.platform_id)[0].name}
                  <span class="text-xs">•</span>
                  <RelativeTime date={job.created_at} />
                </p>
                <div class="flex flex-wrap gap-1">
                  {#each job.tags as tag}
                    <div class="badge badge-soft badge-sm badge-info">
                      <span class="block first-letter:uppercase">{tag.name['en-US']}</span>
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
          <h1 class="merriweather mt-10 text-2xl font-bold">{i18n('jobs.emptyTitle')}</h1>
          <p class="py-6 text-sm">{i18n('jobs.emptyDescription')}</p>
        </div>
      {/if}
    </div>
  </section>
</main>
