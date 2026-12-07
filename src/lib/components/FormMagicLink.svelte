<script lang="ts">
  import { app } from '#lib/shared.svelte.ts'
  import { enhance } from '$app/forms'

  let email = $state('')
</script>

<form
  class="card-body"
  method="POST"
  use:enhance={() => {
    app.sendingEmail = true
    return async ({ update }) => {
      app.formSendLinkSubmitted = true
      app.magicLinkSentTo = !!email ? `${email}` : ''
      await update({ reset: false })
    }
  }}
>
  <fieldset class="fieldset">
    <label class="floating-label" for="email">
      <span>Email address</span>
      <input type="email" id="email" name="email" placeholder="mail@site.com" class="input input-md" autocomplete="email" required bind:value={email} />
    </label>
    {#if app.sendingEmail}
      <button class="btn mt-4 btn-primary" type="button">
        <span class="loading loading-sm loading-spinner"></span>
        <span>Sending...</span>
      </button>
    {:else}
      <button type="submit" class="btn mt-4 btn-primary">
        <span>Send me a magic link</span>
      </button>
    {/if}
  </fieldset>
</form>
