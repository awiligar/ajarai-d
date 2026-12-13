// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
  namespace App {
    // interface Error {}
    // interface Locals {}
    // interface PageData {}
    // interface PageState {}
    // interface Platform {}
    interface ApiSuccess<T> {
      message?: string
      error?: undefined
      data?: T
    }
    interface Health {
      status: string
    }
    interface Toast {
      id: string
      message: string
      duration: number
    }
    interface ApiError {
      message?: string
      error: string
      data?: undefined
    }
    interface I18n {
      'en-US': string
      'id-ID': string
    }
    interface User {
      id: string
      email: string
    }
    interface Tag {
      id: string
      name: I18n
      slug: string
      created_at: string
      updated_at: string
    }
    interface WorkType {
      code: string
      name: I18n
      description: I18n
      sort_order: number
      created_at: string
      updated_at: string
    }
    interface Platform {
      id: string
      slug: string
      name: string
      alternate_name: string
      parent_company: string
      business_model: string
      logo_url: string | null
      website_url: string
      referral_url: string | null
      tagline: I18n
      overview: I18n
      rating: {
        source: string
        score: number
        review_count: number
        url: string
        as_of: string
      }
      typical_pay: {
        amount: number
        currency: string
        unit: string
        sample_size: number
        as_of: string
      }
      work_types: string[]
      status: string
      is_featured: boolean
      sort_order: number
      created_at: string
      updated_at: string
    }
    interface Job {
      id: string
      platform_id: string
      slug: string
      title: I18n
      about: I18n
      requirements: I18n[]
      tags: Tag[]
      work_type: string
      pay_min: number
      pay_max: number
      pay_currency: string
      pay_unit: string
      apply_url: string
      status: string
      expires_at: string
      created_at: string
      updated_at: string
    }
    interface BaseBlock {
      type: string
      preview?: boolean
      [key: string]: unknown
    }
    interface HeadingBlock extends BaseBlock {
      type: 'heading'
      text: I18n
      level?: number
    }
    interface ParagraphBlock extends BaseBlock {
      type: 'paragraph'
      text: I18n
    }
    interface InteractiveContainerBlock extends BaseBlock {
      type: 'interactive_container'
      blocks: Block[]
    }
    interface ComparisonOption {
      id: string
      label: string
      text: I18n
    }
    interface ComparisonBlock extends BaseBlock {
      type: 'comparison'
      correctAnswer: string
      options: ComparisonOption[]
    }
    interface AiVibeCheckBlock extends BaseBlock {
      type: 'ai_vibe_check'
      selection?: 'least_voted' | 'mixed' | 'random'
      aiVibeCheckId?: string
    }
    interface AccordionBlock extends BaseBlock {
      type: 'accordion'
      text: i18n
      title: i18n
    }
    type KnownBlock = | HeadingBlock | ParagraphBlock | InteractiveContainerBlock | ComparisonBlock | AiVibeCheckBlock
    type Block = KnownBlock | BaseBlock
    interface Article {
      id: string
      type: string
      schema_version: string
      kind: string
      slug: string
      title: I18n
      summary: I18n
      description: I18n
      cover_url: string | null
      youtube_id: string | null
      body_md: I18n
      blocks: Block[]
      estimated_minutes: number | null
      tags: string[]
      difficulty: string
      show_progress: boolean | null
      allow_interaction: boolean | null
      excerpt: string | null
      platform_id: string | null
      status: string
      is_featured: boolean | null
      published_at: string
      author_id: string
      access: string
      created_at: string
      updated_at: string
    }
    interface AiVibeCheck {
      id: string
      slug: string
      title: I18n
      prompt: I18n
      response_a: I18n
      response_b: I18n
      model_a: string
      model_b: string
      image_url: string | null
      status: string
      published_at: string | null
      created_at: string
      updated_at: string
    }
    interface Plan {
      id: string
      code: string
      name: I18n
      price_idr: number
      duration_days: number
      created_at: string
    }
  }
}

export {}
