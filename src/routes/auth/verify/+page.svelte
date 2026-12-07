<script lang="ts">
  import { app } from '#lib/shared.svelte.ts'
  import { fetchMe } from '#lib/fetchers/index.ts'
  import { goto } from '$app/navigation'
  import { onMount } from 'svelte'
  import type { PageData } from './$types'

  let { data }: { data: PageData } = $props()

  const obj = $derived(data as any),
    token = $derived(obj.token as string)

  const onToken = async () => {
    if (!!token) {
      await new Promise((resolve) => setTimeout(resolve, 1000))
      const res = await fetchMe()
      app.user = res as App.User
      goto('/dashboard')
    }
  }

  onMount(() => onToken())
</script>

<svelte:head>
  <title>AjarAI | Verify sign-in</title>
</svelte:head>

<main>
  <section class="hero min-h-screen bg-base-200">
    <div class="hero-content text-center">
      <div class="max-w-md">
        <h1 class="merriweather text-5xl font-bold">Verifying your sign-in</h1>
        <p class="py-6">We're securely verifying your magic link. This will only take a moment.</p>
        <button class="btn btn-ghost btn-sm" type="button">
          <span class="loading loading-xs loading-spinner"></span>
          <span>Please wait...</span>
        </button>
      </div>
    </div>
  </section>
</main>
