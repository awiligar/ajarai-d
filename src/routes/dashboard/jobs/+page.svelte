<script lang="ts">
  import RelativeTime from '#lib/components/RelativeTime.svelte'
  import { formatNumber } from '#lib/utils/index.ts'
  import type { PageData } from './$types'

  let { data }: { data: PageData } = $props()

  const obj = $derived(data as any),
    platforms = $derived(obj.platforms as App.Platform[]),
    jobs = $derived(obj.jobs as App.Job[])
</script>

<svelte:head>
  <title>AjarAI | Jobs</title>
</svelte:head>

<header class="navbar">
  <div class="navbar-start"></div>
  <div class="navbar-end">
    <a class="btn" href="/dashboard/job">
      <span>Add job</span>
    </a>
  </div>
</header>
<main>
  <section class="hero">
    <div class="hero-content">
      <div class="flex flex-wrap">
        {#each jobs as job (job.id)}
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
                    <span class="first-letter:uppercase">{tag.name['en-US']}</span>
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
