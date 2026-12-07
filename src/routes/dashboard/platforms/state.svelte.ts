import { app } from "#lib/shared.svelte.ts"
import { goto } from "$app/navigation"

const initialPlatform: App.Platform = {
  id: '',
  slug: '',
  name: '',
  alternate_name: '',
  parent_company: '',
  business_model: '',
  logo_url: null,
  website_url: '',
  referral_url: null,
  tagline: { 'id-ID': '', 'en-US': '' },
  overview: { 'id-ID': '', 'en-US': '' },
  rating: {
    source: 'Trustpilot',
    score: 4.5,
    review_count: 1,
    url: '',
    as_of: ''
  },
  typical_pay: {
    amount: 10,
    currency: 'USD',
    unit: 'task',
    sample_size: 1,
    as_of: ''
  },
  work_types: [],
  status: 'draft',
  is_featured: false,
  sort_order: 10,
  created_at: '',
  updated_at: ''
}

export class PlatformsPageState {
  onAddPlatform = () => {
    app.platform = initialPlatform
    goto('/dashboard/platform')
  }

  onEditPlatform = (platfrom: App.Platform) => {
    app.platform = platfrom
    goto('/dashboard/edit-platform')
  }
}