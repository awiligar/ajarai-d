import { fetchEditPlatform, fetchAddWorkType } from "#lib/fetchers/index.ts"
import { addToast, app, initialWorkType } from "#lib/shared.svelte.ts"
import { generateCode, setModal } from "#lib/utils/index.ts"
import { goto } from "$app/navigation"
import { tick } from "svelte"

export class EditPlatformPageState {
  selectedCodes = $state<string[]>([])
  setOfWorkTypes = $state<App.WorkType[]>([])
  modalMode = $state<'set' | 'add'>('set')
  code = $derived(generateCode(app.workType.name['en-US']))
  savingWorkType = $state(false)
  savingPlatform = $state(false)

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

  onSelect = (code: string) => {
    if (this.selectedCodes.includes(code)) {
      this.selectedCodes = this.selectedCodes.filter((c) => c !== code)
    } else {
      this.selectedCodes = [...this.selectedCodes, code]
    }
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

  onSetWorkTypes = () => {
    this.setOfWorkTypes = app.workTypes.filter((workType) => this.selectedCodes.includes(workType.code))
    setModal('modal_work_type', 'close')
  }

  onRemove = (index: number, code: string) => {
    if (index === 0) return
    this.setOfWorkTypes = this.setOfWorkTypes.filter((workType) => workType.code !== code)
  }

  initWorkTypes = (codes: string[], workTypes: App.WorkType[]): App.WorkType[] => {
    const workTypesToSet: App.WorkType[] = []
    codes.forEach((code) => {
      const workType = workTypes.find((workType) => workType.code === code)
      if (workType) workTypesToSet.push(workType)
    })
    return workTypesToSet
  }

  onSubmit = async (event: SubmitEvent) => {
    event.preventDefault()
    app.platform.work_types = this.setOfWorkTypes.map((workType) => workType.code)
    const res = await fetchEditPlatform(app.platform)
    const toastMessage = !!res.error ? res.error : res.message
    addToast({ message: toastMessage })
    goto('/dashboard/platforms')
  }
}