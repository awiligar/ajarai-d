<script lang="ts">
  import { i18n } from '#lib/shared.svelte.ts'
</script>

<svelte:head>
  <title>AjarAI | Dashboard</title>
</svelte:head>

<main>
  <section class="hero min-h-screen bg-base-200">
    <div class="hero-content">
      <div class="max-w-3xl text-center">
        <h1 class="merriweather text-3xl font-bold">{i18n('dashboard.heading')}</h1>
        <p class="py-6">{i18n('dashboard.instruction')}</p>
      </div>
    </div>
  </section>
</main>
