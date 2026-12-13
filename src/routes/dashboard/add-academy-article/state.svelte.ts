import { fetchAddTag } from "#lib/fetchers/index.ts"
import { addToast, app } from "#lib/shared.svelte.ts"
import { generateId, setModal, slugify } from "#lib/utils/index.ts"

export class AddAcademyArticlePageState {
  readonly accesses = [{ id: 0, type: "plus" }, { id: 1, type: "free" }]
  readonly levels = [{ id: 0, name: 'foundation' }, { id: 1, name: 'beginner' }, { id: 2, name: 'intermediate' }, { id: 3, name: 'advanced' }]
  readonly statuses = [{ id: 0, type: "draft" }, { id: 1, type: "published" }]
  readonly steps = [{ id: 0, name: 'metadata' }, { id: 1, name: 'blocks' }, { id: 2, name: 'preview' }]
  readonly blockTypes = [
    { id: 0, type: 'paragraph' },
    { id: 1, type: 'heading' },
    { id: 2, type: 'callout' },
    { id: 3, type: 'interactive_container' },
    { id: 4, type: 'comparison' },
    { id: 5, type: 'ai_vibe_check' },
    { id: 6, type: 'table' },
    { id: 7, type: 'figure' },
    { id: 8, type: 'rating' },
    { id: 9, type: 'accordion' },
    { id: 10, type: 'rubric_input' },
    { id: 11, type: 'flashcards' }
  ]
  readonly calloutVariants = [{ id: 0, value: 'info' }, { id: 1, value: 'success' }, { id: 2, value: 'warning' }, { id: 3, value: 'danger' }, { id: 4, value: 'tip' }]
  readonly aiVibeCheckSelections = [{ id: 0, value: 'random' }, { id: 1, value: 'least_voted' }, { id: 2, value: 'mixed' }]

  blockId = $state('')
  blocks = $state<App.Block[]>([])
  interactiveContainerId = $state('')
  currentStep = $state(1)
  modalMode = $state<'tag' | 'add-block' | 'ai-vibe-checks'>('tag')
  tag = $state<App.Tag>({ id: '', name: { 'en-US': '', 'id-ID': '' }, slug: '', created_at: '', updated_at: '' })
  tagSlug = $derived(slugify(this.tag.name['en-US']))
  savingTag = $state(false)

  initBlocks = (initialBlocks: App.Block[]): App.BaseBlock[] => {
    let blocks: App.Block[] = []
    for (const block of initialBlocks) {
      const obj = { id: generateId(), ...block }
      blocks.push(obj)
    }
    return blocks
  }

  onOpenModal = (mode: 'tag' | 'add-block') => {
    this.interactiveContainerId = ''
    this.modalMode = mode
    setModal('academy_article_modal', 'open')
  }

  onAddBlock = (type: string) => {
    let newBlock: App.Block = { id: generateId(), type }
    if (type === 'paragraph') {
      newBlock = { text: { 'id-ID': '', 'en-US': '' }, preview: false, ...newBlock }
    } else if (type === 'heading') {
      newBlock = { level: 2, text: { 'id-ID': '', 'en-US': '' }, preview: false, ...newBlock }
    } else if (type === 'callout') {
      newBlock = { variant: 'info', text: { 'id-ID': '', 'en-US': '' }, ...newBlock }
    } else if (type === 'interactive_container') {
      newBlock = { blocks: <App.Block[]>[], ...newBlock }
    } else if (type === 'comparison') {
      const options = [{ id: 'A', label: '', text: { 'id-ID': '', 'en-US': '' } }, { id: 'B', label: '', text: { 'id-ID': '', 'en-US': '' } }]
      newBlock = { correctAnswer: 'B', options, ...newBlock }
    } else if (type === 'ai_vibe_check') {
      newBlock = { selection: 'mixed', aiVibeCheckId: '', ...newBlock }
    } else if (type === 'table') {
      addToast({ message: 'under-development' })
    } else if (type === 'figure') {
      addToast({ message: 'under-development' })
    } else if (type === 'accordion') {
      addToast({ message: 'under-development' })
    } else if (type === 'rubric_input') {
      addToast({ message: 'under-development' })
    } else if (type === 'flashcards') {
      addToast({ message: 'under-development' })
    } else {
      addToast({ message: 'unsupported-type' })
    }
    if (!!this.interactiveContainerId) {
      const findIndex = this.blocks.findIndex((block) => block.id === this.interactiveContainerId)
      if (findIndex !== -1) (this.blocks[findIndex].blocks as App.Block[]).push(newBlock)
    } else {
      this.blocks.push(newBlock)
    }
    this.interactiveContainerId = ''
    setModal('academy_article_modal', 'close')
  }

  onAddInteractiveContainerItem = (id: string) => {
    this.interactiveContainerId = id
    this.modalMode = 'add-block'
    setModal('academy_article_modal', 'open')
  }

  onTogglePreview = (id: string, preview: boolean) => {
    const findIndex = this.blocks.findIndex((block) => block.id === id)
    if (findIndex !== -1) this.blocks[findIndex].preview = !preview
  }

  onDeleteBlock = (id: string) => {
    const findIndex = this.blocks.findIndex((block) => block.id === id)
    if (findIndex !== -1) this.blocks.splice(findIndex, 1)
  }

  onSelectTag = (tag: App.Tag) => {
    if (app.article.tags.includes(tag.slug)) {
      app.article.tags = app.article.tags.filter((t) => t !== tag.slug)
    } else {
      app.article.tags.push(tag.slug)
    }
  }

  onToggleSelectionMode = (block: App.Block) => {
    const { id, type, ...b } = block
    const checkBlock = b as App.AiVibeCheckBlock
    if (!!checkBlock.aiVibeCheckId) {
      for (const block of this.blocks) {
        if (block.id === id) {
          const checkBlock = block as App.AiVibeCheckBlock
          checkBlock.aiVibeCheckId = ''
          break
        } else if (block.type === 'interactive_container') {
          const containerBlock = block as App.InteractiveContainerBlock
          for (const innerBlock of containerBlock.blocks) {
            if (innerBlock.id === id) {
              const checkBlock = innerBlock as App.AiVibeCheckBlock
              checkBlock.aiVibeCheckId = ''
              break
            }
          }
        }
      }
    } else {
      this.blockId = id as string
      this.modalMode = 'ai-vibe-checks'
      setModal('academy_article_modal', 'open')
    }
  }

  onSelectAiVibeCheck = (aiVibeCheckId: string) => {
    for (const block of this.blocks) {
      if (block.id === this.blockId) {
        const checkBlock = block as App.AiVibeCheckBlock
        checkBlock.aiVibeCheckId = aiVibeCheckId
        break
      } else if (block.type === 'interactive_container') {
        const containerBlock = block as App.InteractiveContainerBlock
        for (const innerBlock of containerBlock.blocks) {
          if (innerBlock.id === this.blockId) {
            const checkBlock = innerBlock as App.AiVibeCheckBlock
            checkBlock.aiVibeCheckId = aiVibeCheckId
            break
          }
        }
      }
    }
    this.blockId = ''
    setModal('academy_article_modal', 'close')
  }

  onSaveTag = async () => {
    this.savingTag = true
    this.tag.slug = this.tagSlug
    const res = await fetchAddTag(this.tag)
    if (!app.tags.map((v) => v.slug).some((slug) => slug === res.data!.slug)) {
      app.tags.push(res.data!)
    }
    this.savingTag = false
    setModal('academy_article_modal', 'close')
  }
}