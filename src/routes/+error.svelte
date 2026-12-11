<script lang="ts">
  import { page } from '$app/state'
</script>

<svelte:head>
  <title>AjarAI | Error</title>
</svelte:head>

<main>
  <section class="hero min-h-screen">
    <div class="relative hero-content z-10 text-center">
      <div class="max-w-md">
        <h1 class="merriweather text-5xl font-bold">{page.status}</h1>
        <p class="block py-6 lowercase first-letter:uppercase">{page.error?.message}</p>
      </div>
    </div>
  </section>
</main>
