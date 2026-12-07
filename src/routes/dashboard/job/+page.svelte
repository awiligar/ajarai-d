<script lang="ts">
  import { goto } from '$app/navigation'
  import { JobPageState, type Requirement } from './state.svelte'
  import { onMount } from 'svelte'
  import { app } from '#lib/shared.svelte.ts'
  import { generateId, setModal, slugify } from '#lib/utils/index.ts'
  import GripVertical from '#icons/lucide/GripVertical.svelte'
  import Save from '#icons/lucide/Save.svelte'
  import type { PageData } from './$types'
  import { fetchAddJob, fetchAddTag } from '#lib/fetchers/index.ts'
  import type EasyMDE from 'easymde'

  let { data }: { data: PageData } = $props()

  const obj = $derived(data as any),
    workTypes = $derived(obj.workTypes as App.WorkType[]),
    platforms = $derived(obj.platforms as App.Platform[]),
    tags = $derived(obj.tags as App.Tag[])

  let pageState = new JobPageState()
  let aboutId = $state.raw<EasyMDE>()
  let aboutEn = $state.raw<EasyMDE>()
  let requirements = $state<Requirement[]>([])
  let modalMode = $state<'platform' | 'tag'>('platform')
  let selectedPlatform = $state<App.Platform>()
  let selectedWorkType = $state<App.WorkType>()
  let jobPlatformName = $derived(!!selectedPlatform ? selectedPlatform.name : '')
  let jobWorkType = $derived(!!selectedWorkType ? selectedWorkType.name['en-US'] : '')
  let slug = $derived(slugify(app.job.title['en-US']))
  let tag = $state<App.Tag>({ id: '', name: { 'en-US': '', 'id-ID': '' }, slug: '', created_at: '', updated_at: '' })
  let tagSlug = $derived(slugify(tag.name['en-US']))
  let savingTag = $state(false)
  let savingJob = $state(false)
  let selectedTags = $state<App.Tag[]>([])
  let expiresAt = $state(new Date().toISOString().split('T')[0])

  const initEditor = async () => {
    aboutId = await pageState.initEasyMDE('about_id')
    aboutEn = await pageState.initEasyMDE('about_en')
  }

  const onAddRequirement = () => {
    const requirement: Requirement = { id: generateId(), 'id-ID': '', 'en-US': '' }
    requirements.push(requirement)
    setModal('modal_job', 'close')
  }

  const onRemoveRequirement = (id: string) => {
    if (requirements.length > 1) {
      requirements = requirements.filter((requirement) => requirement.id !== id)
    }
  }

  const onSelectWorkType = (code: string) => {
    const filter = workTypes.filter((v) => v.code === code)
    selectedWorkType = filter[0]
  }

  const onProcceed = () => {
    setModal('modal_job', 'close')
  }

  const onAddTag = () => {
    modalMode = 'tag'
    setModal('modal_job', 'open')
  }

  const onSaveTag = async () => {
    savingTag = true
    tag.slug = tagSlug
    const res = await fetchAddTag(tag)
    if (!app.tags.map((v) => v.slug).some((slug) => slug === res.data!.slug)) {
      app.tags.push(res.data!)
    }
    savingTag = false
    setModal('modal_job', 'close')
  }

  const onSelectTag = (slug: string) => {
    if (selectedTags.map((v) => v.slug).some((s) => s === slug)) {
      selectedTags = selectedTags.filter((v) => v.slug !== slug)
    } else {
      const tag = app.tags.filter((v) => v.slug === slug)[0]
      selectedTags.push(tag)
    }
  }

  const onSubmit = async () => {
    app.job.platform_id = selectedPlatform?.id ?? ''
    app.job.work_type = selectedWorkType?.code ?? ''
    app.job.slug = slug
    const jobRequirements = requirements.map((requirement) => {
      return { 'id-ID': requirement['id-ID'], 'en-US': requirement['en-US'] }
    })
    app.job.requirements = jobRequirements
    app.job.tags = selectedTags
    app.job.about['id-ID'] = aboutId?.value() ?? ''
    app.job.about['en-US'] = aboutEn?.value() ?? ''
    app.job.expires_at = new Date(expiresAt).toISOString()
    if (app.job.pay_max < app.job.pay_min) {
      app.job.pay_max = app.job.pay_min
    }
    await fetchAddJob(app.job)
    goto('/dashboard/jobs')
  }

  onMount(() => {
    app.tags = tags
    setModal('modal_job', 'open')
    requirements.push(pageState.initRequirement())
    initEditor()
  })
</script>

<svelte:head>
  <title>AjarAI | Add job</title>
</svelte:head>

<dialog id="modal_job" class="modal">
  {#if modalMode === 'platform'}
    <div class="modal-box">
      {#if !!selectedPlatform}
        <h3 class="merriweather text-lg font-bold">Choose one work type</h3>
      {:else}
        <h3 class="merriweather text-lg font-bold">Add job to platform</h3>
      {/if}
      <ul class="menu w-full">
        {#each platforms as platform (platform.id)}
          {@const active = selectedPlatform?.id == platform.id}
          <li>
            <button class:menu-active={active} onclick={() => (selectedPlatform = platform)}>
              <span>{platform.name}</span>
            </button>
          </li>
        {/each}
        {#if !!selectedPlatform}
          {#each selectedPlatform.work_types as workType}
            {@const active = selectedWorkType?.code === workType}
            <li>
              <button class:menu-active={active} onclick={() => onSelectWorkType(workType)}>
                <span>{workTypes.filter((v) => v.code === workType)[0].name['en-US']}</span>
              </button>
            </li>
          {/each}
        {/if}
      </ul>
      <div class="modal-action">
        <button class="btn" type="button" onclick={onProcceed} disabled={!selectedPlatform || !selectedWorkType}>
          <span>Procceed</span>
        </button>
      </div>
    </div>
  {:else}
    <div class="modal-box">
      <h3 class="merriweather text-lg font-bold">Tag</h3>
      <fieldset class="fieldset py-4">
        <label class="floating-label mb-3">
          <span>id-ID</span>
          <input type="text" id="job_tag_id" name="job_tag_id" class="input w-full" placeholder="Tanpa gelar" bind:value={tag.name['id-ID']} />
        </label>
        <label class="floating-label">
          <span>en-US</span>
          <input type="text" id="job_tag_id" name="job_tag_id" class="input w-full" placeholder="No degree" bind:value={tag.name['en-US']} />
        </label>
        <label class="fieldset-label" for="generated_job_slug">Generated tag slug</label>
        <input class="input w-full" id="generated_tag_slug" name="generated_tag_slug" type="text" placeholder="no-degree" autocomplete="off" readonly aria-readonly="true" spellcheck="false" bind:value={tagSlug} />
      </fieldset>
      <div class="modal-action">
        <form method="dialog">
          <button class="btn">Close</button>
        </form>
        {#if savingTag}
          <button type="button" class="btn">
            <span class="loading loading-sm loading-spinner"></span>
            <span>Saving...</span>
          </button>
        {/if}
        <button type="button" class="btn" onclick={onSaveTag}>
          <span>Save</span>
        </button>
      </div>
    </div>
  {/if}
</dialog>
<main>
  <section class="hero">
    <div class="hero-content w-full max-w-4xl">
      <form class="card-body" onsubmit={onSubmit}>
        <h1 class="card-title">Job</h1>
        <fieldset class="fieldset">
          <fieldset class="fieldset rounded-box border border-base-300 bg-base-100 p-4">
            <legend class="fieldset-legen">Basic information</legend>
            <label class="floating-label mb-3">
              <span>Platform</span>
              <input type="text" id="job_platform_name" name="job_platform_name" class="input w-full" readonly bind:value={jobPlatformName} />
            </label>
            <label class="floating-label">
              <span>Work type</span>
              <input type="text" id="job_work_type" name="job_work_type" class="input w-full" readonly bind:value={jobWorkType} />
            </label>
            <fieldset class="fieldset rounded-box border border-base-300 bg-base-200 p-4">
              <legend class="fieldset-legen">Title</legend>
              <label class="floating-label mb-3">
                <span>id-ID</span>
                <input type="text" id="job_title_id" name="job_title_id" placeholder="Proyek Anotasi Audio" class="input w-full" required autocomplete="organization-title" maxlength="100" bind:value={app.job.title['id-ID']} />
              </label>
              <label class="floating-label">
                <span>en-US</span>
                <input type="text" id="job_title_en" name="job_title_en" placeholder="Audio Annotation Project" class="input w-full" required autocomplete="organization-title" maxlength="100" bind:value={app.job.title['en-US']} />
              </label>
            </fieldset>
            <label class="fieldset-label" for="generated_job_slug">Generated slug</label>
            <input class="input mb-3 w-full" id="generated_job_slug" name="generated_job_slug" type="text" placeholder="audio-annotation-project" autocomplete="off" readonly aria-readonly="true" spellcheck="false" bind:value={slug} />
            <label class="floating-label">
              <span>Application URL</span>
              <input type="url" id="job_application_url" name="job_application_url" class="input w-full" placeholder="https://acme.com/jobs/data-annotation#apply" autocomplete="url" bind:value={app.job.apply_url} />
            </label>
          </fieldset>
          <fieldset class="fieldset rounded-box border border-base-300 bg-base-100 p-4">
            <legend class="fieldset-legend">Job description</legend>
            <fieldset class="fieldset rounded-box border border-base-300 bg-base-200 p-4">
              <legend class="fieldset-legen">About</legend>
              <p class="label">id-ID</p>
              <textarea name="about_id" id="about_id" rows="5"></textarea>
              <p class="label">en-US</p>
              <textarea name="about_en" id="about_en" rows="5"></textarea>
            </fieldset>
            <p class="label">Requirements</p>
            <ul class="space-y-1">
              {#each requirements as requirement (requirement.id)}
                <li class="flex border-1 border-base-300">
                  <button class="btn h-13 rounded-none border-0 border-r-1 shadow-none" type="button" aria-label="Reorder requirement">
                    <GripVertical class="h-4 w-4" />
                  </button>
                  <div class="flex-1">
                    <label class="input w-full rounded-none border-none shadow-none input-xs outline-none">
                      <span class="label">id-ID</span>
                      <input id={`${requirement.id}_id`} name={`${requirement.id}_id`} type="text" required bind:value={requirement['id-ID']} />
                    </label>
                    <hr class="h-1 text-base-300" />
                    <label class="input w-full rounded-none border-none shadow-none input-xs outline-none">
                      <span class="label">en-US</span>
                      <input id={`${requirement.id}_en`} name={`${requirement.id}_en`} type="text" required bind:value={requirement['en-US']} />
                    </label>
                  </div>
                  <button class="btn h-13 rounded-none border-0 border-l-1 shadow-none" type="button" aria-label="Remove requirement" onclick={() => onRemoveRequirement(requirement.id)}>
                    <span>—</span>
                  </button>
                </li>
              {/each}
            </ul>
            <button class="btn" type="button" onclick={onAddRequirement}>
              <span>Add requirements</span>
            </button>
            <fieldset class="fieldset rounded-box border border-base-300 bg-base-200 p-4">
              <legend class="fieldset-legen">Tags</legend>
              <div class="flex flex-wrap gap-1">
                <button class="btn btn-dash btn-xs" type="button" aria-label="Add tag" onclick={onAddTag}>
                  <span>+</span>
                </button>
                {#each app.tags as tag (tag.slug)}
                  {@const active = selectedTags.map((v) => v.slug).includes(tag.slug)}
                  <button class="btn btn-xs" class:btn-primary={active} type="button" onclick={() => onSelectTag(tag.slug)}>
                    <span>{tag.name['en-US']}</span>
                  </button>
                {/each}
              </div>
            </fieldset>
          </fieldset>
          <fieldset class="fieldset rounded-box border border-base-300 bg-base-100 p-4">
            <legend class="fieldset-legend">Payment information</legend>
            <div class="flex gap-1">
              <label class="floating-label flex-1">
                <span>Min</span>
                <input type="number" id="job_payment_min" name="job_payment_min" class="input w-full" min="0" step="any" bind:value={app.job.pay_min} />
              </label>
              <label class="floating-label flex-1">
                <span>Max</span>
                <input type="number" id="job_payment_max" name="job_payment_max" class="input w-full" min="0" step="any" bind:value={app.job.pay_max} />
              </label>
            </div>
            <div class="flex gap-1">
              <select id="typical_pay_currency" class="select flex-1" name="typical_pay_currency" required bind:value={app.job.pay_currency}>
                <option value="USD">USD</option>
                <option value="IDR">IDR</option>
              </select>
              <select id="typical_pay_unit" class="select flex-1" name="typical_pay_unit" required bind:value={app.job.pay_unit}>
                <option value="hour">hour</option>
                <option value="month">month</option>
                <option value="task">task</option>
                <option value="project">project</option>
              </select>
            </div>
          </fieldset>
          <fieldset class="fieldset rounded-box border border-base-300 bg-base-100 p-4">
            <legend class="fieldset-legend">Publication settings</legend>
            <select id="platform_status" class="select w-full" name="platform_status" required bind:value={app.job.status}>
              <option value="draft">draft</option>
              <option value="active">active</option>
              <option value="hidden">closed</option>
            </select>
            <label class="label" for="job_expires_at">Expiration date</label>
            <input class="input w-full" type="date" id="job_expires_at" name="job_expires_at" bind:value={expiresAt} />
          </fieldset>
        </fieldset>
        <div class="card-actions justify-end">
          {#if savingJob}
            <button class="btn btn-neutral" type="button">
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
      </form>
    </div>
  </section>
</main>
