import { fetchAddPlatform, fetchAddWorkType } from "#lib/fetchers/index.ts"
import { app, initialWorkType } from "#lib/shared.svelte.ts"
import { generateCode, setModal, slugify } from "#lib/utils/index.ts"
import { goto } from "$app/navigation"

export class PlatformPageState {
  selectedCodes = $state<string[]>([])
  setOfWorkTypes = $state<App.WorkType[]>([])
  slug = $derived(slugify(app.platform.name))
  modalMode = $state<'set' | 'add'>('set')
  code = $derived(generateCode(app.workType.name['en-US']))
  savingWorkType = $state(false)
  savingPlatform = $state(false)
  logoUrl = $derived(!!this.slug ? `${this.slug}.svg` : '')

  openModal = () => {
    if (app.workTypes.length) {
      this.modalMode = 'set'
    } else {
      this.modalMode = 'add'
    }
    this.selectedCodes = []
    setModal('modal_work_type', 'open')
  }

  onSetModalMode = () => {
    app.workType = initialWorkType
    this.modalMode = 'add'
  }

  onSetWorkTypes = () => {
    this.setOfWorkTypes = app.workTypes.filter((workType) => this.selectedCodes.includes(workType.code))
    setModal('modal_work_type', 'close')
  }

  onSelect = (code: string) => {
    if (this.selectedCodes.includes(code)) {
      this.selectedCodes = this.selectedCodes.filter((c) => c !== code)
    } else {
      this.selectedCodes = [...this.selectedCodes, code]
    }
  }

  onRemove = (code: string) => {
    this.setOfWorkTypes = this.setOfWorkTypes.filter((workType) => workType.code !== code)
  }

  onSubmit = async (event: SubmitEvent) => {
    event.preventDefault()
    app.platform.slug = this.slug
    app.platform.work_types = this.setOfWorkTypes.map((workType) => workType.code)
    app.platform.logo_url = `https://ajarai.my.id/platforms/${this.logoUrl}`
    await fetchAddPlatform(app.platform)
    goto('/dashboard/platforms')
  }

  onSaveWorkType = async () => {
    this.savingWorkType = true
    app.workType.code = this.code
    const res = await fetchAddWorkType(app.workType)
    const newWorkType = res.data
    if (!app.workTypes.some((t) => t.code === newWorkType?.code)) app.workTypes.push(newWorkType!)
    this.savingWorkType = false
    this.modalMode = 'set'
  }
}
