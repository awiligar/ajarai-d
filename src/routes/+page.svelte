<script lang="ts">
  import FormMagicLink from '#lib/components/FormMagicLink.svelte'
  import HealthCheck from '#lib/components/HealthCheck.svelte'
  import ExternalLink from '#lib/components/icons/lucide/ExternalLink.svelte'
  import Mail from '#lib/components/icons/lucide/Mail.svelte'
  import { app, i18n } from '#lib/shared.svelte.ts'
  import { onMount } from 'svelte'
  import { LandingPageState } from './state.svelte'

  let pageState = new LandingPageState()

  onMount(() => pageState.shouldShowHealthCheck())
</script>

<svelte:head>
  <title>AjarAI | Sign in</title>
</svelte:head>

<main>
  <section class="hero min-h-screen">
    <div class="hero-content w-full max-w-4xl flex-col justify-between lg:flex-row">
      <div class="text-center lg:text-left">
        {#if app.formSendLinkSubmitted}
          <h1 class="merriweather text-5xl font-bold">{i18n('landing.checkInboxTitle')}</h1>
          <p class="max-w-sm py-6">{i18n('landing.magicLinkSentDescription')}</p>
        {:else}
          <h1 class="merriweather text-5xl font-bold">{i18n('landing.greetings')}</h1>
          <p class="max-w-sm py-6">{i18n('landing.magicLinkInstruction')}</p>
        {/if}
      </div>
      <div class="card w-full max-w-sm shrink-0 bg-base-100">
        {#if app.formSendLinkSubmitted}
          <div class="card-body">
            <fieldset class="fieldset rounded-box border border-base-300 bg-base-200 p-4">
              <legend class="fieldset-legend">{i18n('landing.magicLinkSentTo')}</legend>
              <label for="magic_link_email" class="input">
                <Mail class="h-[1em] opacity-50" />
                <input id="magic_link_email" name="magic_link_email" class="text-base-content/50" type="text" bind:value={app.magicLinkSentTo} readonly />
              </label>
            </fieldset>
            <div class="card-actions justify-end">
              <button class="btn w-full" onclick={pageState.onResend}>
                <span>{i18n('landing.resendMagicLinkLabel')}</span>
              </button>
            </div>
          </div>
        {:else}
          <FormMagicLink />
        {/if}
      </div>
    </div>
  </section>
</main>
<footer class="footer p-10">
  <aside class="flex gap-1">
    {#if pageState.showHealthCheck}
      <HealthCheck checking={pageState.checking} status={pageState.status} onCheck={pageState.onCheck} />
      <a class="btn btn-xs" href="https://api.ajarai.my.id/healthz" target="_blank" rel="noopener noreferrer" aria-describedby="open-in-new-tab">
        <span>{i18n('landing.wakeServer')}</span>
        <ExternalLink class="h-[1em]" />
      </a>
    {/if}
  </aside>
</footer>
