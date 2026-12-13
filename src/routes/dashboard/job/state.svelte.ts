import { goto } from '$app/navigation'
import { addToast, app, initialPlatform, initialWorkType } from '#lib/shared.svelte.ts'
import { fetchAddJob, fetchAddTag } from '#lib/fetchers/index.ts'
import { generateId, setModal, slugify } from '#lib/utils/index.ts'

export type Requirement = { id: string; 'id-ID': string; 'en-US': string }

export class JobPageState {
  aboutId = $state.raw<EasyMDE>()
  aboutEn = $state.raw<EasyMDE>()
  requirements = $state<Requirement[]>([])
  modalMode = $state<'platform' | 'tag'>('platform')
  selectedPlatform = $state<App.Platform>()
  selectedWorkType = $state<App.WorkType>()
  jobPlatformName = $derived(!!this.selectedPlatform ? this.selectedPlatform.name : '')
  jobWorkType = $derived(!!this.selectedWorkType ? this.selectedWorkType.name['en-US'] : '')
  slug = $derived(slugify(app.job.title['en-US']))
  tag = $state<App.Tag>({ id: '', name: { 'en-US': '', 'id-ID': '' }, slug: '', created_at: '', updated_at: '' })
  tagSlug = $derived(slugify(this.tag.name['en-US']))
  savingTag = $state(false)
  savingJob = $state(false)
  selectedTags = $state<App.Tag[]>([])
  expiresAt = $state(new Date().toISOString().split('T')[0])

  initEasyMDE = async (target: string, initialValue = '') => {
    const { default: EasyMDE } = await import('easymde')

    const easyMDE = new EasyMDE({
      element: document.getElementById(target)!,
      initialValue,
      spellChecker: false,
      status: false,
      toolbar: ['bold', 'italic', 'strikethrough', 'heading-2', 'unordered-list', 'ordered-list', 'quote', 'link'],
      shortcuts: { togglePreview: null, toggleSideBySide: null, toggleFullScreen: null }
    })

    return easyMDE
  }

  initRequirement = (): Requirement => {
    const requirement: Requirement = { id: generateId(), 'id-ID': 'Memiliki izin sah untuk bekerja di Indonesia.', 'en-US': 'Must be eligible to work in Indonesia.' }
    return requirement
  }

  initEditor = async () => {
    this.aboutId = await this.initEasyMDE('about_id')
    this.aboutEn = await this.initEasyMDE('about_en')
  }

  onAddRequirement = () => {
    const requirement: Requirement = { id: generateId(), 'id-ID': '', 'en-US': '' }
    this.requirements.push(requirement)
    setModal('modal_job', 'close')
  }

  onRemoveRequirement = (id: string) => {
    if (this.requirements.length > 1) {
      this.requirements = this.requirements.filter((requirement) => requirement.id !== id)
    }
  }

  onSelectWorkType = (code: string, workTypes: App.WorkType[]) => {
    const filter = workTypes.filter((v) => v.code === code)
    this.selectedWorkType = filter[0]
  }

  onProcceed = () => {
    setModal('modal_job', 'close')
  }

  onAddTag = () => {
    this.modalMode = 'tag'
    setModal('modal_job', 'open')
  }

  onSaveTag = async () => {
    this.savingTag = true
    this.tag.slug = this.tagSlug
    const res = await fetchAddTag(this.tag)
    if (!app.tags.map((v) => v.slug).some((slug) => slug === res.data!.slug)) {
      app.tags.push(res.data!)
    }
    this.savingTag = false
    setModal('modal_job', 'close')
  }

  onSelectTag = (slug: string) => {
    if (this.selectedTags.map((v) => v.slug).some((s) => s === slug)) {
      this.selectedTags = this.selectedTags.filter((v) => v.slug !== slug)
    } else {
      const tag = app.tags.filter((v) => v.slug === slug)[0]
      this.selectedTags.push(tag)
    }
  }

  onResetSelectedPlatform = () => {
    this.selectedWorkType = initialWorkType
    this.selectedPlatform = initialPlatform
  }

  onSubmit = async (event: SubmitEvent) => {
    event.preventDefault()
    app.job.platform_id = this.selectedPlatform?.id ?? ''
    app.job.work_type = this.selectedWorkType?.code ?? ''
    app.job.slug = this.slug
    const jobRequirements = this.requirements.map((requirement) => {
      return { 'id-ID': requirement['id-ID'], 'en-US': requirement['en-US'] }
    })
    app.job.requirements = jobRequirements
    app.job.tags = this.selectedTags
    app.job.about['id-ID'] = this.aboutId?.value() ?? ''
    app.job.about['en-US'] = this.aboutEn?.value() ?? ''
    app.job.expires_at = new Date(this.expiresAt).toISOString()
    if (app.job.pay_max < app.job.pay_min) {
      app.job.pay_max = app.job.pay_min
    }
    const res = await fetchAddJob(app.job)
    if (res.error) {
      addToast({ message: res.error })
    } else {
      addToast({ message: res.message })
    }
    goto('/dashboard/jobs')
  }
}