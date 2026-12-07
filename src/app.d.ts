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
  }
}

export {}
