<script lang="ts">
  import { onMount } from 'svelte'
  import { app, i18n } from '#lib/shared.svelte.ts'
  import EmptyState from '#lib/components/EmptyState.svelte'
  import RelativeTime from '#lib/components/RelativeTime.svelte'
  import type { PageData } from './$types'
  import { AiVibeCheckPageState } from './state.svelte'

  let pageState = new AiVibeCheckPageState(),
    { data }: { data: PageData } = $props()

  const obj = $derived(data as any),
    checks = $derived(obj.checks as App.AiVibeCheck[])

  onMount(() => {
    app.checks = checks
  })
</script>

<svelte:head>
  <title>AjarAI | AI vibe checks</title>
</svelte:head>

<main>
  <section class={`${!app.checks.length ? 'hero' : 'hero min-h-[calc(100vh-64px)]'}`}>
    <div class="hero-content w-full max-w-5xl">
      {#if !app.checks.length}
        <table class="table">
          <thead>
            <tr>
              <th><span></span></th>
              <th><span>Slug</span></th>
              <th><span></span></th>
            </tr>
          </thead>
          <tbody>
            {#each app.checks as check (check.id)}
              <tr>
                <th>
                  <RelativeTime class="text-xs" date={pageState.getDate(check)} />
                </th>
                <td>
                  <p class="link text-xs link-hover">{check.slug}</p>
                </td>
                <td>
                  <div class="grid justify-end gap-1 sm:flex">
                    {#if check.status === 'draft'}
                      <div class="dropdown dropdown-end">
                        <div tabindex="0" role="button" class="btn m-1 btn-xs">
                          {#if pageState.pending && pageState.selectedId === check.id}
                            <span class="loading loading-xs loading-spinner"></span>
                          {:else}
                            {check.status}
                          {/if}
                        </div>
                        <ul tabindex="-1" class="dropdown-content menu z-1 w-30 menu-sm rounded-box bg-base-100 p-2 shadow-sm">
                          <li>
                            <button type="button" onclick={() => pageState.onPublish(check.id)}>
                              <span>Publish</span>
                            </button>
                          </li>
                        </ul>
                      </div>
                    {:else}
                      <button type="button" class="btn btn-xs" onclick={() => pageState.onPublished(check.published_at!)}>
                        <span>{check.status}</span>
                      </button>
                    {/if}
                  </div>
                </td>
              </tr>
            {/each}
          </tbody>
        </table>
      {:else}
        <div class="text-center">
          <EmptyState class="inline-block" />
          <h1 class="merriweather mt-10 text-2xl font-bold">{i18n('aiVibeChecks.emptyTitle')}</h1>
          <p class="py-6 text-sm">{i18n('aiVibeChecks.emptyDescription')}</p>
        </div>
      {/if}
    </div>
  </section>
</main>
