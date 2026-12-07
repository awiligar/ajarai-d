<script lang="ts">
  import { onMount } from 'svelte'
  import { goto } from '$app/navigation'

  import { fetchAddPlatform, fetchAddWorkType } from '#lib/fetchers/index.ts'
  import { app } from '#lib/shared.svelte.ts'
  import { generateCode, setModal, slugify } from '#lib/utils/index.ts'
  import ArrowLeft from '#icons/lucide/ArrowLeft.svelte'

  import type { PageData } from './$types'

  let { data }: { data: PageData } = $props()
  let selectedCodes = $state<string[]>([])
  let setOfWorkTypes = $state<App.WorkType[]>([])
  let slug = $derived(slugify(app.platform.name))
  let modalMode = $state<'set' | 'add'>('set')
  let code = $derived(generateCode(app.workType.name['en-US']))
  let savingWorkType = $state(false)
  let savingPlatform = $state(false)
  let logoUrl = $derived(!!slug ? `${slug}.svg` : '')

  const obj = $derived(data as any),
    workTypes = $derived(obj.workTypes as App.WorkType[])

  const openModal = () => {
    if (app.workTypes.length) {
      modalMode = 'set'
    } else {
      modalMode = 'add'
    }
    selectedCodes = []
    setModal('modal_work_type', 'open')
  }

  const onSetWorkTypes = () => {
    setOfWorkTypes = app.workTypes.filter((workType) => selectedCodes.includes(workType.code))
    setModal('modal_work_type', 'close')
  }

  const onSelect = (code: string) => {
    if (selectedCodes.includes(code)) {
      selectedCodes = selectedCodes.filter((c) => c !== code)
    } else {
      selectedCodes = [...selectedCodes, code]
    }
  }

  const onRemove = (code: string) => {
    setOfWorkTypes = setOfWorkTypes.filter((workType) => workType.code !== code)
  }

  const onSubmit = async () => {
    app.platform.slug = slug
    app.platform.work_types = setOfWorkTypes.map((workType) => workType.code)
    app.platform.logo_url = `https://ajarai.my.id/platforms/${logoUrl}`
    await fetchAddPlatform(app.platform)
    goto('/dashboard/platforms')
  }

  const onSaveWorkType = async () => {
    savingWorkType = true
    app.workType.code = code
    const res = await fetchAddWorkType(app.workType)
    const newWorkType = res.data
    if (!app.workTypes.some((t) => t.code === newWorkType?.code)) app.workTypes.push(newWorkType!)
    savingWorkType = false
    modalMode = 'set'
  }

  onMount(() => {
    app.platform.rating.as_of = new Date().toISOString().split('T')[0]
    app.platform.typical_pay.as_of = new Date().toISOString().split('T')[0]
    if (workTypes.length) setOfWorkTypes = [workTypes[0]]
    if (!app.workTypes.length) app.workTypes = workTypes
  })
</script>

<svelte:head>
  <title>AjarAI | Add platform</title>
</svelte:head>

<dialog id="modal_work_type" class="modal">
  <div class="modal-box">
    {#if modalMode === 'add'}
      <header class="navbar">
        <button class="btn btn-circle btn-sm" type="button" onclick={() => (modalMode = 'set')}>
          <ArrowLeft class="h-4 w-4" />
        </button>
        <h3 class="merriweather px-4 text-lg font-bold">Add work type</h3>
      </header>
      <form aria-labelledby="work-type-form-title" autocomplete="off">
        <fieldset class="fieldset">
          <legend class="sr-only" id="work-type-form-title">Work type</legend>
          <fieldset class="fieldset rounded-box border border-base-300 bg-base-200 p-4">
            <legend class="fieldset-legend">Name</legend>
            <label class="floating-label" for="name_id">
              <span>id-ID</span>
              <input
                class="input w-full"
                id="name_id"
                name="name_id"
                type="text"
                lang="id"
                placeholder="Nama dalam bahasa Indonesia"
                autocomplete="off"
                required
                minlength="2"
                maxlength="100"
                spellcheck="true"
                bind:value={app.workType.name['id-ID']}
              />
            </label>
            <label class="floating-label mt-3" for="name_en">
              <span>en-US</span>
              <input class="input w-full" id="name_en" name="name_en" type="text" lang="en" placeholder="Name in English" autocomplete="off" required minlength="2" maxlength="100" spellcheck="true" bind:value={app.workType.name['en-US']} />
            </label>
          </fieldset>
          <label class="fieldset-label" for="generated_code">Generated code</label>
          <input class="input w-full" id="generated_code" name="generated_code" type="text" placeholder="generated_code" autocomplete="off" readonly aria-readonly="true" aria-describedby="generated_code_hint" spellcheck="false" bind:value={code} />
          <fieldset class="fieldset rounded-box border border-base-300 bg-base-200 p-4">
            <legend class="fieldset-legend">Description</legend>
            <label class="floating-label" for="description_id">
              <span>id-ID</span>
              <input
                class="input w-full"
                id="description_id"
                name="description_id"
                type="text"
                lang="id"
                placeholder="Deskripsi dalam bahasa Indonesia."
                autocomplete="off"
                maxlength="255"
                spellcheck="true"
                bind:value={app.workType.description['id-ID']}
              />
            </label>
            <label class="floating-label mt-3" for="description_en">
              <span>en-US</span>
              <input class="input w-full" id="description_en" name="description_en" type="text" lang="en" placeholder="Description in English." autocomplete="off" maxlength="255" spellcheck="true" bind:value={app.workType.description['en-US']} />
            </label>
          </fieldset>
          <label class="label" for="sort_order">Sort order</label>
          <input class="input w-full" id="sort_order" name="sort_order" type="number" inputmode="numeric" placeholder="10" min="0" step="1" autocomplete="off" required bind:value={app.workType.sort_order} />
        </fieldset>
      </form>
      <div class="modal-action">
        <form method="dialog">
          <button class="btn">Close</button>
        </form>
        {#if savingWorkType}
          <button class="btn" type="button">
            <span class="loading loading-sm loading-spinner"></span>
            <span>Saving...</span>
          </button>
        {:else}
          <button class="btn" type="button" onclick={onSaveWorkType}>
            <span>Save</span>
          </button>
        {/if}
      </div>
    {:else}
      <h3 class="text-lg font-bold">Work type</h3>
      <div class="mt-6 flex flex-wrap gap-1">
        <button class="btn btn-dash btn-xs" onclick={() => (modalMode = 'add')}>
          <span>+</span>
        </button>
        {#each app.workTypes as workType (workType.code)}
          {@const active = selectedCodes.includes(workType.code)}
          <button class="btn btn-xs" class:btn-primary={active} onclick={() => onSelect(workType.code)}>
            <span>{workType.name['en-US']}</span>
          </button>
        {/each}
      </div>
      <div class="modal-action">
        <form method="dialog">
          <button class="btn">Close</button>
        </form>
        <button class="btn" type="button" onclick={onSetWorkTypes}>
          <span>Set</span>
        </button>
      </div>
    {/if}
  </div>
</dialog>
<main>
  <section class="hero">
    <div class="hero-content w-full max-w-3xl">
      <form class="card-body" onsubmit={onSubmit}>
        <h1 class="card-title">Platform</h1>
        <fieldset class="fieldset">
          <fieldset class="fieldset rounded-box border border-base-300 bg-base-100 p-4">
            <legend class="fieldset-legend">Basic information</legend>
            <label class="floating-label">
              <span>Name</span>
              <input type="text" id="name" name="name" placeholder="Scale AI" class="input w-full" required autocomplete="organization" bind:value={app.platform.name} />
            </label>
            <label for="slug" class="label">Generated slug</label>
            <input type="text" id="slug" name="slug" placeholder="scale-ai" class="input mb-3 w-full" readonly required bind:value={slug} />
            <label class="floating-label">
              <span>Alternate name</span>
              <input type="text" id="alternate_name" name="alternate_name" placeholder="Scale" class="input w-full" bind:value={app.platform.alternate_name} />
            </label>
            <label for="logo_url" class="label">Generated logo URL</label>
            <label class="input w-full">
              <span class="label hidden sm:flex">https://ajarai.my.id/platforms/</span>
              <input type="text" id="logo_url" name="logo_url" readonly bind:value={logoUrl} />
            </label>
          </fieldset>
          <fieldset class="fieldset rounded-box border border-base-300 bg-base-100 p-4">
            <legend class="fieldset-legend">Company & business</legend>
            <label class="floating-label">
              <span>Parent company</span>
              <input type="text" id="parent_company" name="parent_company" placeholder="Scalable Platfrom" class="input mb-3 w-full" bind:value={app.platform.parent_company} />
            </label>
            <label class="floating-label">
              <span>Business model</span>
              <input type="text" id="business_model" name="business_model" placeholder="Expert Data Labeling" class="input mb-3 w-full" bind:value={app.platform.business_model} />
            </label>
            <label class="floating-label">
              <span>Website URL</span>
              <input type="url" id="website_url" name="website_url" class="input mb-3 w-full" placeholder="https://site.com" autocomplete="url" bind:value={app.platform.website_url} />
            </label>
            <label class="floating-label">
              <span>Referral URL</span>
              <input type="url" id="referral_url" name="referral_url" class="input w-full" placeholder="https://site.com/ref/username" autocomplete="url" bind:value={app.platform.referral_url} />
            </label>
          </fieldset>
          <fieldset class="fieldset rounded-box border border-base-300 bg-base-100 p-4">
            <legend class="fieldset-legend">Content & description</legend>
            <fieldset class="fieldset rounded-box border border-base-300 bg-base-200 p-4">
              <legend class="fieldset-legend">Tagline</legend>
              <label class="label" for="tagline_id">id-ID</label>
              <textarea class="textarea h-24 w-full" id="tagline_id" name="tagline_id" placeholder="Acme Audio membayar tarif umum sebesar $18/jam, sekitar $2 ribu per bulan untuk 20 jam kerja per minggu." bind:value={app.platform.tagline['id-ID']}
              ></textarea>
              <label class="label" for="tagline_en">en-US</label>
              <textarea class="textarea h-24 w-full" id="tagline_en" name="tagline_en" placeholder="Acme Audio pays a typical $18/hr, about $2k a month at 20 hours a week." bind:value={app.platform.tagline['en-US']}></textarea>
            </fieldset>
            <fieldset class="fieldset rounded-box border border-base-300 bg-base-200 p-4">
              <legend class="fieldset-legend">Overview</legend>
              <label class="label" for="overview_id">id-ID</label>
              <textarea class="textarea h-24 w-full" id="overview_id" name="overview_id" placeholder="Deskripsi dalam Bahasa Indonesia." bind:value={app.platform.overview['id-ID']}></textarea>
              <label class="label" for="overview_en">en-US</label>
              <textarea class="textarea h-24 w-full" id="overview_en" name="overview_en" placeholder="Overview in English." bind:value={app.platform.overview['en-US']}></textarea>
            </fieldset>
          </fieldset>
          <fieldset class="fieldset rounded-box border border-base-300 bg-base-100 p-4">
            <legend class="fieldset-legend">Rating & reputation</legend>
            <label class="floating-label mb-3">
              <span>Source</span>
              <input type="text" id="rating_source" name="rating_source" class="input w-full" readonly bind:value={app.platform.rating.source} />
            </label>
            <label class="floating-label mb-3">
              <span>Score</span>
              <input type="number" id="rating_score" name="rating_score" class="input w-full" min="0" max="5" step="any" bind:value={app.platform.rating.score} />
            </label>
            <label class="floating-label mb-3">
              <span>Review count</span>
              <input type="number" id="review_count" name="review_count" class="input w-full" min="0" step="1" bind:value={app.platform.rating.review_count} />
            </label>
            <label class="floating-label">
              <span>Trustpilot URL</span>
              <input type="url" id="rating_url" name="rating_url" class="input w-full" placeholder="https://www.trustpilot.com/review/www.alignerr.com" autocomplete="url" bind:value={app.platform.rating.url} />
            </label>
            <label class="label" for="rating_as_of">As of</label>
            <input class="input w-full" type="date" id="rating_as_of" name="rating_as_of" bind:value={app.platform.rating.as_of} />
          </fieldset>
          <fieldset class="fieldset rounded-box border border-base-300 bg-base-100 p-4">
            <legend class="fieldset-legend">Typical Compensation</legend>
            <label class="floating-label mb-3">
              <span>Amount</span>
              <input type="number" id="typical_pay_amount" name="typical_pay_amount" class="input w-full" placeholder="60" min="0" step="any" bind:value={app.platform.typical_pay.amount} />
            </label>
            <select id="typical_pay_currency" class="select mb-3 w-full" name="typical_pay_currency" required bind:value={app.platform.typical_pay.currency}>
              <option value="USD">USD</option>
              <option value="IDR">IDR</option>
            </select>
            <select id="typical_pay_unit" class="select mb-3 w-full" name="typical_pay_unit" required bind:value={app.platform.typical_pay.unit}>
              <option value="hour">hour</option>
              <option value="month">month</option>
              <option value="task">task</option>
              <option value="project">project</option>
            </select>
            <label class="floating-label">
              <span>Sample size</span>
              <input type="number" id="typical_pay_sample_size" name="typical_pay_sample_size" class="input w-full" placeholder="60" min="0" step="1" bind:value={app.platform.typical_pay.sample_size} />
            </label>
            <label class="label" for="typical_pay_as_of">As of</label>
            <input class="input w-full" type="date" id="typical_pay_as_of" name="typical_pay_as_of" bind:value={app.platform.typical_pay.as_of} />
          </fieldset>
          <fieldset class="fieldset rounded-box border border-base-300 bg-base-100 p-4">
            <legend class="fieldset-legend">Platform settings</legend>
            <fieldset class="mb-3 fieldset rounded-box border border-base-300 bg-base-200 p-4">
              <legend class="fieldset-legend">Work type</legend>
              <div class="flex flex-wrap gap-1">
                <button type="button" class="btn btn-dash btn-xs" onclick={openModal}>
                  <span>+</span>
                </button>
                {#each setOfWorkTypes as workType (workType.code)}
                  <button class="btn btn-xs" type="button" onclick={() => onRemove(workType.code)}>
                    <span>{workType.name['en-US']}</span>
                    <span>—</span>
                  </button>
                {/each}
              </div>
            </fieldset>
            <select id="platform_status" class="select mb-3 w-full" name="platform_status" required bind:value={app.platform.status}>
              <option value="draft">draft</option>
              <option value="active">active</option>
              <option value="hidden">hidden</option>
            </select>
            <div class="mb-3 flex rounded-box border-1 border-base-300 p-2">
              <label class="label flex-1" for="is_featured">
                <input type="checkbox" id="is_featured" name="is_featured" class="checkbox" bind:checked={app.platform.is_featured} />
                Featured
              </label>
            </div>
            <label class="floating-label">
              <span>Sort order</span>
              <input type="number" id="platform_sort_order" name="platform_sort_order" class="input w-full" placeholder="10" min="0" step="1" bind:value={app.platform.sort_order} />
            </label>
          </fieldset>
        </fieldset>
        <div class="card-actions justify-end">
          {#if savingPlatform}
            <button type="submit" class="btn">
              <span class="loading loading-sm loading-spinner"></span>
              <span>Saving...</span>
            </button>
          {:else}
            <button type="submit" class="btn">Save</button>
          {/if}
        </div>
      </form>
    </div>
  </section>
</main>
