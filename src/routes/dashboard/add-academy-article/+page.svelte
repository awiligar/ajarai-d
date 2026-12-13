<script lang="ts">
  import { onMount } from 'svelte'
  import t9n from '#lib/i18n/i18n.ts'
  import { app, initialBlocks } from '#lib/shared.svelte.ts'
  import ArrowUpLeft from '#icons/lucide/ArrowUpLeft.svelte'
  import Check from '#icons/lucide/Check.svelte'
  import Plus from '#icons/lucide/Plus.svelte'
  import type { PageData } from './$types'
  import { AddAcademyArticlePageState } from './state.svelte'

  let pageState = new AddAcademyArticlePageState(),
    { data }: { data: PageData } = $props()

  const obj = $derived(data as any),
    tags = $derived(obj.tags as App.Tag[]),
    checks = $derived(obj.checks as App.AiVibeCheck[])

  onMount(() => {
    app.tags = tags
    if (!pageState.blocks.length) pageState.blocks = pageState.initBlocks(initialBlocks)
  })
</script>

<svelte:head>
  <title>AjarAI | Add academy article</title>
</svelte:head>

<dialog id="academy_article_modal" class="modal">
  {#if pageState.modalMode === 'tag'}
    <div class="modal-box">
      <h3 class="merriweather text-lg font-bold">Tag</h3>
      <fieldset class="fieldset py-4">
        <label class="floating-label mb-3" for="academy_article_tag_id">
          <span>id-ID</span>
          <input type="text" id="academy_article_tag_id" name="academy_article_tag_id" class="input w-full" placeholder="Tanpa gelar" bind:value={pageState.tag.name['id-ID']} />
        </label>
        <label class="floating-label" for="academy_article_tag_en">
          <span>en-US</span>
          <input type="text" id="academy_article_tag_en" name="academy_article_tag_en" class="input w-full" placeholder="No degree" bind:value={pageState.tag.name['en-US']} />
        </label>
        <label class="fieldset-label" for="academy_article_generated_tag_slug">Generated tag slug</label>
        <input
          class="input w-full"
          id="academy_article_generated_tag_slug"
          name="academy_article_generated_tag_slug"
          type="text"
          placeholder="no-degree"
          autocomplete="off"
          readonly
          aria-readonly="true"
          spellcheck="false"
          bind:value={pageState.tagSlug}
        />
      </fieldset>
      <div class="modal-action">
        <form method="dialog">
          <button class="btn">Close</button>
        </form>
        {#if pageState.savingTag}
          <button type="button" class="btn">
            <span class="loading loading-sm loading-spinner"></span>
            <span>Saving...</span>
          </button>
        {/if}
        <button type="button" class="btn" onclick={pageState.onSaveTag}>
          <span>Save</span>
        </button>
      </div>
    </div>
  {:else if pageState.modalMode === 'add-block'}
    <div class="modal-box">
      <h3 class="merriweather mb-3 text-lg font-bold">Select block type</h3>
      <div class="rounded-box border-1 border-base-300 bg-base-200">
        <ul class="menu w-full">
          {#each pageState.blockTypes as type (type.id)}
            {@const blockName = type.type.startsWith('ai') ? 'AI vibe check' : type.type.replaceAll('_', ' ')}
            {#if !!pageState.interactiveContainerId && type.type === 'interactive_container'}
              <li class="hidden"></li>
            {:else}
              <li>
                <button class="btn-icon-hover justify-between" type="button" onclick={() => pageState.onAddBlock(type.type)}>
                  <span class="block text-xs first-letter:uppercase">
                    {blockName}
                  </span>
                  <ArrowUpLeft class="icon h-[1em]" />
                </button>
              </li>
            {/if}
          {/each}
        </ul>
      </div>
    </div>
  {:else if pageState.modalMode === 'ai-vibe-checks'}
    <div class="modal-box">
      <h3 class="merriweather mb-3 text-lg font-bold">Select AI vibe check</h3>
      <div class="rounded-box border-1 border-base-300 bg-base-200">
        <ul class="menu w-full">
          {#each checks as check (check.id)}
            <li>
              <button class="btn-icon-hover justify-between" type="button" onclick={() => pageState.onSelectAiVibeCheck(check.id)}>
                <span class="line-clamp-1 text-xs">{check.title['en-US']}</span>
                <ArrowUpLeft class="icon h-[1em]" />
              </button>
            </li>
          {/each}
        </ul>
      </div>
    </div>
  {:else}
    <div class="modal-box"></div>
  {/if}
  <form method="dialog" class="modal-backdrop">
    <button>close</button>
  </form>
</dialog>
<header class="sticky top-[64px] z-20 grid border-b-1 border-base-content/10 bg-base-200 py-4">
  <ul class="steps mx-auto w-full max-w-3xl">
    {#each pageState.steps as step, i (step.id)}
      {@const active = i <= pageState.currentStep}
      <li class="step" class:step-primary={active}>
        <small class="block opacity-80 first-letter:uppercase">{step.name}</small>
      </li>
    {/each}
  </ul>
</header>
<main>
  <section class="hero">
    <div class="hero-content w-full max-w-3xl">
      {#if pageState.currentStep === 0}
        <form class="card w-full">
          <fieldset class="fieldset">
            <fieldset class="fieldset rounded-box border border-base-300 bg-base-100 p-4">
              <legend class="fieldset-legend">Title</legend>
              <label class="floating-label mb-3 w-full" for="academy_article_title_id">
                <span>id-ID</span>
                <input class="input w-full" id="academy_article_title_id" name="academy_article_title_id" type="text" placeholder="Menilai Respons AI" />
              </label>
              <label class="floating-label w-full" for="academy_article_title_en">
                <span>en-US</span>
                <input class="input w-full" id="academy_article_title_en" name="academy_article_title_en" type="text" placeholder="Evaluating AI Responses" />
              </label>
            </fieldset>
            <label class="fieldset-label" for="academy_article_generated_slug">Generated slug</label>
            <input id="academy_article_generated_slug" name="academy_article_generated_slug" class="input w-full" type="text" placeholder="evaluating-ai-responses" />
            <fieldset class="fieldset rounded-box border border-base-300 bg-base-100 p-4">
              <legend class="fieldset-legend">Excerpt</legend>
              <span class="label">id-ID</span>
              <textarea id="academy_article_excerpt_id" name="academy_article_excerpt_id" class="textarea h-24 w-full" placeholder={t9n['id-ID'].addAcademyArticle.placeholders.excerpt}></textarea>
              <span class="label">en-US</span>
              <textarea id="academy_article_excerpt_en" name="academy_article_excerpt_en" class="textarea h-24 w-full" placeholder={t9n['en-US'].addAcademyArticle.placeholders.excerpt}></textarea>
            </fieldset>
            <fieldset class="fieldset rounded-box border border-base-300 bg-base-100 p-4">
              <legend class="fieldset-legend">Description</legend>
              <span class="label">id-ID</span>
              <textarea id="academy_article_description_id" name="academy_article_description_id" class="textarea h-24 w-full" placeholder={t9n['id-ID'].addAcademyArticle.placeholders.description}></textarea>
              <span class="label">en-US</span>
              <textarea id="academy_article_description_en" name="academy_article_description_en" class="textarea h-24 w-full" placeholder={t9n['en-US'].addAcademyArticle.placeholders.description}></textarea>
            </fieldset>
            <fieldset class="fieldset rounded-box border border-base-300 bg-base-100 p-4">
              <legend class="fieldset-legend">Summary</legend>
              <span class="label">id-ID</span>
              <textarea id="academy_article_summary_id" name="academy_article_summary_id" class="textarea h-24 w-full" placeholder={t9n['id-ID'].addAcademyArticle.placeholders.summary}></textarea>
              <span class="label">en-US</span>
              <textarea id="academy_article_summary_en" name="academy_article_summary_en" class="textarea h-24 w-full" placeholder={t9n['en-US'].addAcademyArticle.placeholders.summary}></textarea>
            </fieldset>
            <fieldset class="fieldset rounded-box border border-base-300 bg-base-100 p-4">
              <legend class="fieldset-legend">Media</legend>
              <label class="floating-label mb-3 w-full" for="academy_article_cover_url">
                <span>Cover URL</span>
                <input class="input w-full" id="academy_article_cover_url" name="academy_article_cover_url" type="text" placeholder="https://ajarai.my.id/academy/evaluating-ai-responses_1920x1080.png" />
              </label>
              <label class="floating-label mb-3 w-full" for="academy_article_yt_id">
                <span>YouTube ID</span>
                <input class="input w-full" id="academy_article_yt_id" name="academy_article_yt_id" type="text" placeholder="dQw4w9WgXcQ" />
              </label>
            </fieldset>
            <fieldset class="fieldset rounded-box border border-base-300 bg-base-100 p-4">
              <legend class="fieldset-legend">Learning settings</legend>
              <span class="label">Difficulty level</span>
              <select class="select w-full" id="academy_article_difficulty" name="academy_article_difficulty">
                {#each pageState.levels as level (level.id)}
                  <option value={level.name}>
                    <span>{level.name}</span>
                  </option>
                {/each}
              </select>
              <fieldset class="fieldset rounded-box border border-base-300 bg-base-200 p-4">
                <legend class="fieldset-legend">Tags</legend>
                <div class="flex flex-wrap gap-1">
                  <button class="btn btn-dash btn-neutral btn-xs" type="button" onclick={() => pageState.onOpenModal('tag')}>
                    <span>+</span>
                  </button>
                  {#each app.tags as tag (tag.slug)}
                    {@const active = app.article.tags.includes(tag.slug)}
                    <button class="btn btn-xs" class:btn-neutral={active} type="button" onclick={() => pageState.onSelectTag(tag)}>
                      <span>{tag.name['en-US']}</span>
                      {#if active}
                        <span>—</span>
                      {/if}
                    </button>
                  {/each}
                </div>
              </fieldset>
            </fieldset>
            <fieldset class="fieldset rounded-box border border-base-300 bg-base-100 p-4">
              <legend class="fieldset-legend">Publication</legend>
              <div class="flex rounded-box border-1 border-base-300 p-2">
                <label class="label flex-1" for="academy_article_is_featured">
                  <input type="checkbox" id="academy_article_is_featured" name="academy_article_is_featured" class="checkbox" bind:checked={app.platform.is_featured} />
                  Featured
                </label>
              </div>
              <span class="label">Access</span>
              <select class="select w-full" id="academy_article_access" name="academy_article_access">
                {#each pageState.accesses as access (access.id)}
                  <option value={access.type}>
                    <span>{access.type}</span>
                  </option>
                {/each}
              </select>
              <span class="label">Status</span>
              <select class="select w-full" id="academy_article_status" name="academy_article_status">
                {#each pageState.statuses as status (status.id)}
                  <option value={status.type}>
                    <span>{status.type}</span>
                  </option>
                {/each}
              </select>
            </fieldset>
          </fieldset>
          <div class="card-body">
            <div class="card-actions justify-end">
              <button class="btn" type="button" onclick={() => pageState.currentStep++}>
                <span>Next</span>
              </button>
            </div>
          </div>
        </form>
      {:else if pageState.currentStep === 1}
        <div class="card w-full">
          <form class="card-body">
            {#each pageState.blocks as block, i (block.id)}
              {@const blockId:string = block.id as string}
              {@const textI18n = block.text as App.I18n}
              <div class="academy-block-item space-y-1">
                <header class="academy-block-header flex items-center">
                  <div class="flex-1">
                    <div class="badge badge-xs badge-secondary">
                      <span class="block first-letter:uppercase">
                        {block.type.replaceAll('_', ' ')}
                      </span>
                    </div>
                  </div>
                  <div class="academy-block-header-end flex flex-0 gap-1">
                    {#if block.preview}
                      <button class="btn btn-xs" class:btn-success={block.preview} type="button" disabled={i < 2} onclick={() => pageState.onTogglePreview(blockId, block.preview!)}>
                        {#if block.preview}
                          <Check class="h-[1em]" />
                        {:else}
                          <span>—</span>
                        {/if}
                        <span>Preview</span>
                      </button>
                    {/if}
                    <button class="btn btn-xs" type="button" disabled={i < 2} onclick={() => pageState.onDeleteBlock(blockId)}>
                      <span>—</span>
                    </button>
                  </div>
                </header>
                <fieldset class="fieldset rounded-box border border-base-300 bg-base-100 p-4">
                  {#if block.type === 'paragraph'}
                    <span class="label">id-ID</span>
                    <textarea class="textarea w-full textarea-xs" name={`${block.type}_id_${block.id}`} id={`${block.type}_id_${block.id}`} bind:value={textI18n['id-ID']}></textarea>
                    <span class="label">en-US</span>
                    <textarea class="textarea w-full textarea-xs" name={`${block.type}_en_${block.id}`} id={`${block.type}_en_${block.id}`} bind:value={textI18n['en-US']}></textarea>
                  {:else if block.type === 'heading'}
                    <label for={`${block.type}_level_${block.id}`} class="input w-full input-xs">
                      <span class="label">Level</span>
                      <input id={`${block.type}_level_${block.id}`} name={`${block.type}_level_${block.id}`} type="number" min="2" max="3" bind:value={block.level} />
                    </label>
                    <label for={`${block.type}_id_${block.id}`} class="input w-full input-xs">
                      <span class="label">id-ID</span>
                      <input id={`${block.type}_id_${block.id}`} name={`${block.type}_id_${block.id}`} type="text" bind:value={textI18n['id-ID']} />
                    </label>
                    <label for={`${block.type}_en_${block.id}`} class="input w-full input-xs">
                      <span class="label">en-US</span>
                      <input id={`${block.type}_en_${block.id}`} name={`${block.type}_${block.id}`} type="text" bind:value={textI18n['en-US']} />
                    </label>
                  {:else if block.type === 'callout'}
                    <span class="label">Callout variant</span>
                    <select class="select w-full select-xs" name={`${block.type}_${block.id}`} id={`${block.type}_${block.id}`} bind:this={block.variant}>
                      {#each pageState.calloutVariants as variant (variant.id)}
                        <option value={variant.value}>{variant.value}</option>
                      {/each}
                    </select>
                    <label for={`${block.type}_id_${block.id}`} class="input w-full input-xs">
                      <span class="label">id-ID</span>
                      <input id={`${block.type}_id_${block.id}`} name={`${block.type}_${block.id}`} type="text" bind:value={textI18n['id-ID']} />
                    </label>
                    <label for={`${block.type}_en_${block.id}`} class="input w-full input-xs">
                      <span class="label">en-US</span>
                      <input id={`${block.type}_en_${block.id}`} name={`${block.type}_${block.id}`} type="text" bind:value={textI18n['en-US']} />
                    </label>
                  {:else if block.type === 'interactive_container'}
                    {#each block.blocks as App.Block[] as nestedBlock, i (nestedBlock.id)}
                      {@const nestedBlockId:string = nestedBlock.id as string}
                      {@const nestedBlockTextI18n = nestedBlock.text as App.I18n}
                      <div class="academy-block-item space-y-1">
                        <header class="academy-block-header flex items-center">
                          <div class="flex-1">
                            <div class="badge badge-xs badge-secondary">
                              <span class="block first-letter:uppercase">
                                {nestedBlock.type.replaceAll('_', ' ')}
                              </span>
                            </div>
                          </div>
                          <div class="academy-block-header-end flex flex-0 gap-1">
                            {#if nestedBlock.preview}
                              <button class="btn btn-xs" class:btn-success={nestedBlock.preview} type="button" disabled={i < 2} onclick={() => pageState.onTogglePreview(nestedBlockId, nestedBlock.preview!)}>
                                {#if nestedBlock.preview}
                                  <Check class="h-[1em]" />
                                {:else}
                                  <span>—</span>
                                {/if}
                                <span>Preview</span>
                              </button>
                            {/if}
                            <button class="btn btn-xs" type="button" disabled={i < 2} onclick={() => pageState.onDeleteBlock(nestedBlockId)}>
                              <span>—</span>
                            </button>
                          </div>
                        </header>
                        <fieldset class="fieldset rounded-box border border-base-300 bg-base-100 p-4">
                          {#if nestedBlock.type === 'paragraph'}
                            <span class="label">id-ID</span>
                            <textarea class="textarea w-full textarea-xs" name={`${nestedBlock.type}_id_${nestedBlockId}`} id={`${nestedBlock.type}_id_${nestedBlockId}`} bind:value={nestedBlockTextI18n['id-ID']}></textarea>
                            <span class="label">en-US</span>
                            <textarea class="textarea w-full textarea-xs" name={`${nestedBlock.type}_en_${nestedBlockId}`} id={`${nestedBlock.type}_en_${nestedBlockId}`} bind:value={nestedBlockTextI18n['en-US']}></textarea>
                          {:else if nestedBlock.type === 'heading'}
                            <label for={`${nestedBlock.type}_level_${nestedBlock.id}`} class="input w-full input-xs">
                              <span class="label">Level</span>
                              <input id={`${nestedBlock.type}_level_${nestedBlock.id}`} name={`${nestedBlock.type}_level_${nestedBlock.id}`} type="number" min="2" max="3" bind:value={nestedBlock.level} />
                            </label>
                            <label for={`${nestedBlock.type}_id_${nestedBlockId}`} class="input w-full input-xs">
                              <span class="label">id-ID</span>
                              <input id={`${nestedBlock.type}_id_${nestedBlockId}`} name={`${nestedBlock.type}_id_${nestedBlockId}`} type="text" bind:value={nestedBlockTextI18n['id-ID']} />
                            </label>
                            <label for={`${nestedBlock.type}_en_${nestedBlockId}`} class="input w-full input-xs">
                              <span class="label">en-US</span>
                              <input id={`${nestedBlock.type}_en_${nestedBlockId}`} name={`${nestedBlock.type}_en_${nestedBlockId}`} type="text" bind:value={nestedBlockTextI18n['en-US']} />
                            </label>
                          {:else if nestedBlock.type === 'callout'}
                            <span class="label">Callout variant</span>
                            <select class="select w-full select-xs" name={`${nestedBlock.type}_${nestedBlockId}`} id={`${nestedBlock.type}_${nestedBlockId}`} bind:this={nestedBlock.variant}>
                              {#each pageState.calloutVariants as variant (variant.id)}
                                <option value={variant.value}>{variant.value}</option>
                              {/each}
                            </select>
                            <label for={`${nestedBlock.type}_id_${nestedBlockId}`} class="input w-full input-xs">
                              <span class="label">id-ID</span>
                              <input id={`${nestedBlock.type}_id_${nestedBlockId}`} name={`${nestedBlock.type}_${nestedBlockId}`} type="text" bind:value={nestedBlockTextI18n['id-ID']} />
                            </label>
                            <label for={`${nestedBlock.type}_en_${nestedBlockId}`} class="input w-full input-xs">
                              <span class="label">en-US</span>
                              <input id={`${nestedBlock.type}_en_${nestedBlockId}`} name={`${nestedBlock.type}_${nestedBlockId}`} type="text" bind:value={nestedBlockTextI18n['en-US']} />
                            </label>
                          {:else}
                            <div><span class="label">{block.type}</span></div>
                          {/if}
                        </fieldset>
                      </div>
                    {/each}
                    <button type="button" class="btn w-full btn-sm" onclick={() => pageState.onAddInteractiveContainerItem(blockId)}>
                      <Plus class="h-[1em]" />
                      <span>Add block</span>
                    </button>
                  {:else if block.type === 'comparison'}
                    {#each block.options as App.ComparisonOption[] as option (option.id)}
                      {@const borderColor = block.correctAnswer === option.id ? 'border-success' : 'border-base-300'}
                      {@const placeholder = `Label ${option.id.toUpperCase()}`}
                      <fieldset class={`fieldset rounded-box border ${borderColor} bg-base-200 p-4`}>
                        <legend class="fieldset-legend">{option.label}</legend>
                        <label class="floating-label" for={`${block.type}_${option.id}`}>
                          <span class="uppercase">{option.id}</span>
                          <input type="text" id={`${block.type}_${option.id}`} name={`${block.type}_${option.id}`} class="input w-full input-xs" {placeholder} bind:value={option.label} />
                        </label>
                        <span class="label">id-ID</span>
                        <textarea class="textarea w-full textarea-xs" name={`${block.type}_${option.id}_id`} id={`${block.type}_${option.id}_id`} bind:value={option.text['id-ID']}></textarea>
                        <span class="label">en-US</span>
                        <textarea class="textarea w-full textarea-xs" name={`${block.type}_${option.id}_en`} id={`${block.type}_${option.id}_en`} bind:value={option.text['en-US']}></textarea>
                      </fieldset>
                    {/each}
                    <span class="label">Correct answer</span>
                    <select class="select w-full select-xs" name={`${block.type}_${blockId}`} id={`${block.type}_${blockId}`} bind:value={block.correctAnswer}>
                      <option value="A"><span>A</span></option>
                      <option value="B"><span>B</span></option>
                    </select>
                  {:else if block.type === 'ai_vibe_check'}
                    <div class="flex gap-1">
                      {#if !!block.aiVibeCheckId}
                        <label class="input input-xs" for={`${block.type}_${blockId}`}>
                          <span class="label">ID</span>
                          <input id={`${block.type}_${blockId}`} name={`${block.type}_${blockId}`} type="text" readonly bind:value={block.aiVibeCheckId} />
                        </label>
                      {:else}
                        <select class="select select-xs" name={`${block.type}_${blockId}`} id={`${block.type}_${blockId}`} bind:value={block.selection}>
                          {#each pageState.aiVibeCheckSelections as selection (selection.id)}
                            <option value={selection.value}>{selection.value}</option>
                          {/each}
                        </select>
                      {/if}
                      <button class="btn btn-xs" type="button" onclick={() => pageState.onToggleSelectionMode(block)}>
                        {#if !!block.aiVibeCheckId}
                          <span>Selection</span>
                        {:else}
                          <span>Specific</span>
                        {/if}
                      </button>
                    </div>
                  {:else if block.type === 'accordion'}
                    <div><span class="label">{block.type}</span></div>
                  {:else}
                    <div><span class="label">{block.type}</span></div>
                  {/if}
                </fieldset>
              </div>
            {/each}
            <button type="button" class="btn w-full" onclick={() => pageState.onOpenModal('add-block')}>
              <Plus class="h-4 w-4" />
              <span>Add block</span>
            </button>
            <div class="card-actions justify-end">
              <button class="btn" type="button">
                <span>Next</span>
              </button>
            </div>
          </form>
        </div>
      {/if}
    </div>
  </section>
</main>
