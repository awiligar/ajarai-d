import { generateId } from '#lib/utils/index.ts'

export type Requirement = { id: string; 'id-ID': string; 'en-US': string }

export class JobPageState {
  initEasyMDE = async (target: string, initialValue = '') => {
    const { default: EasyMDE } = await import('easymde')

    const easyMDE = new EasyMDE({
      element: document.getElementById(target)!,
      initialValue,
      spellChecker: false,
      status: false,
      toolbar: ['bold', 'italic', 'strikethrough', 'heading-2', 'unordered-list', 'ordered-list', 'quote', 'link'],
      shortcuts: {
        togglePreview: null,
        toggleSideBySide: null,
        toggleFullScreen: null,
      },
    })

    return easyMDE
  }

  initRequirement = (): Requirement => {
    const requirement: Requirement = { id: generateId(), 'id-ID': 'Memiliki izin sah untuk bekerja di Indonesia.', 'en-US': 'Must be eligible to work in Indonesia.' }
    return requirement
  }
}