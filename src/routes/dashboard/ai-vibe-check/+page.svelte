<script lang="ts">
  import { app, i18n } from '#lib/shared.svelte.ts'
  import t9n from '#lib/i18n/i18n.ts'
  import Save from '#icons/lucide/Save.svelte'
  import { AiVibeCheckPageState } from './state.svelte'

  let pageState = new AiVibeCheckPageState()
</script>

<main>
  <section class="hero">
    <div class="hero-content w-full max-w-3xl">
      <form class="card w-full" onsubmit={pageState.onSubmit}>
        <fieldset class="fieldset">
          <fieldset class="fieldset rounded-box border border-base-300 bg-base-100 p-4">
            <legend class="fieldset-legend">Title</legend>
            <label for="ai_vibe_check_title_id" class="input mb-3 w-full input-sm">
              <span class="label">id-ID</span>
              <input id="ai_vibe_check_title_id" name="ai_vibe_check_title_id" type="text" autocomplete="off" required placeholder={t9n['id-ID'].aiVibeCheck.placeholders.title} bind:value={app.check.title['id-ID']} />
            </label>
            <label for="ai_vibe_check_title_en" class="input w-full input-sm">
              <span class="label">en-US</span>
              <input id="ai_vibe_check_title_en" name="ai_vibe_check_title_en" type="text" autocomplete="off" required placeholder={t9n['en-US'].aiVibeCheck.placeholders.title} bind:value={app.check.title['en-US']} />
            </label>
          </fieldset>
          <label class="label" for="ai_vibe_check_generated_slug">Generated slug</label>
          <input type="text" id="ai_vibe_check_generated_slug" name="ai_vibe_check_generated_slug" class="input w-full input-xs" readonly aria-readonly="true" placeholder={i18n('aiVibeCheck.placeholders.slug')} bind:value={pageState.slug} />
          <span class="label">Image URL</span>
          <label for="ai_vibe_check_image_url" class="input w-full input-sm">
            <span class="label hidden sm:flex">{pageState.imageUrlPrefix}</span>
            <input type="text" id="ai_vibe_check_image_url" name="ai_vibe_check_image_url" placeholder={i18n('aiVibeCheck.placeholders.imageUrl')} bind:value={app.check.image_url} />
          </label>
          <fieldset class="fieldset rounded-box border border-base-300 bg-base-100 p-4">
            <legend class="fieldset-legend">Prompt</legend>
            <label class="label" for="ai_vibe_check_prompt_id">id-ID</label>
            <textarea class="textarea w-full textarea-sm" name="ai_vibe_check_prompt_id" id="ai_vibe_check_prompt_id" rows="4" required placeholder={t9n['id-ID'].aiVibeCheck.placeholders.prompt} bind:value={app.check.prompt['id-ID']}></textarea>
            <label class="label" for="ai_vibe_check_prompt_en">en-US</label>
            <textarea class="textarea w-full textarea-sm" name="ai_vibe_check_prompt_en" id="ai_vibe_check_prompt_en" rows="4" required placeholder={t9n['en-US'].aiVibeCheck.placeholders.prompt} bind:value={app.check.prompt['en-US']}></textarea>
          </fieldset>
          <fieldset class="fieldset rounded-box border border-base-300 bg-base-100 p-4">
            <legend class="fieldset-legend">Model A</legend>
            <label for="ai_vibe_check_model_a" class="floating-label">
              <span>Model name</span>
              <input id="ai_vibe_check_model_a" name="ai_vibe_check_model_a" type="text" class="input w-full input-sm" autocomplete="off" required placeholder="Grok 4.5" bind:value={app.check.model_a} />
            </label>
            <fieldset class="fieldset rounded-box border border-base-300 bg-base-200 p-4">
              <legend class="fieldset-legend">Response</legend>
              <label class="label" for="ai_vibe_check_response_a_id">id-ID</label>
              <textarea class="textarea w-full textarea-sm" name="ai_vibe_check_response_a_id" id="ai_vibe_check_response_a_id" rows="4" required placeholder={t9n['id-ID'].aiVibeCheck.placeholders.responseA} bind:value={app.check.response_a['id-ID']}
              ></textarea>
              <label class="label" for="ai_vibe_check_response_a_en">en-US</label>
              <textarea class="textarea w-full textarea-sm" name="ai_vibe_check_response_a_en" id="ai_vibe_check_response_a_en" rows="4" required placeholder={t9n['en-US'].aiVibeCheck.placeholders.responseA} bind:value={app.check.response_a['en-US']}
              ></textarea>
            </fieldset>
          </fieldset>
          <fieldset class="fieldset rounded-box border border-base-300 bg-base-100 p-4">
            <legend class="fieldset-legend">Model B</legend>
            <label for="ai_vibe_check_model_b" class="floating-label">
              <span>Model name</span>
              <input id="ai_vibe_check_model_b" name="ai_vibe_check_model_b" type="text" class="input w-full input-sm" autocomplete="off" required placeholder="M365 Copilot based on GPT-5 chat model" bind:value={app.check.model_b} />
            </label>
            <fieldset class="fieldset rounded-box border border-base-300 bg-base-200 p-4">
              <legend class="fieldset-legend">Response</legend>
              <label class="label" for="ai_vibe_check_response_b_id">id-ID</label>
              <textarea class="textarea w-full textarea-sm" name="ai_vibe_check_response_b_id" id="ai_vibe_check_response_b_id" rows="4" required placeholder={t9n['id-ID'].aiVibeCheck.placeholders.responseB} bind:value={app.check.response_b['id-ID']}
              ></textarea>
              <label class="label" for="ai_vibe_check_response_b_en">en-US</label>
              <textarea class="textarea w-full textarea-sm" name="ai_vibe_check_response_b_en" id="ai_vibe_check_response_b_en" rows="4" required placeholder={t9n['en-US'].aiVibeCheck.placeholders.responseB} bind:value={app.check.response_b['en-US']}
              ></textarea>
            </fieldset>
          </fieldset>
        </fieldset>
        <div class="card-body">
          <div class="card-actions justify-end">
            {#if pageState.saving}
              <button type="submit" class="btn btn-neutral">
                <span class="loading loading-sm loading-spinner"></span>
                <span>Saving...</span>
              </button>
            {:else}
              <button type="submit" class="btn btn-soft btn-neutral">
                <Save class="h-4 w-4" />
                <span>Save</span>
              </button>
            {/if}
          </div>
        </div>
      </form>
    </div>
  </section>
</main>
