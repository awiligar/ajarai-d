import { generateId } from "./utils"
import { createSubscriber } from 'svelte/reactivity';

/**
 * Reactive "now". Reading `clock.now` inside an effect/template/$derived
 * subscribes to a timer that only runs while something is actually reading it.
 */
class Clock {
  #subscribe = createSubscriber((update) => {
    const id = setInterval(update, 30_000); // refresh every 30s
    return () => clearInterval(id);
  });

  get now(): number {
    this.#subscribe();
    return Date.now();
  }
}

export const clock = new Clock()

type AppState = {
  user: App.User
  formSendLinkSubmitted: boolean
  magicLinkSentTo: string
  sendingEmail: boolean
  workTypes: App.WorkType[]
  workType: App.WorkType
  platforms: App.Platform[]
  platform: App.Platform
  jobs: App.Job[]
  job: App.Job
  tags: App.Tag[]
}

export const app = $state<AppState>({
  user: { id: '', email: '' },
  formSendLinkSubmitted: false,
  magicLinkSentTo: '',
  sendingEmail: false,
  workTypes: [],
  workType: {
    code: '',
    name: { 'id-ID': '', 'en-US': '' },
    description: { 'id-ID': '', 'en-US': '' },
    sort_order: 10,
    created_at: '',
    updated_at: ''
  },
  platforms: [],
  platform: {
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
      review_count: 0,
      url: '',
      as_of: ''
    },
    typical_pay: {
      amount: 10,
      currency: 'USD',
      unit: 'task',
      sample_size: 0,
      as_of: ''
    },
    work_types: [],
    status: 'draft',
    is_featured: false,
    sort_order: 10,
    created_at: '',
    updated_at: ''
  },
  jobs: [],
  job: {
    id: '',
    platform_id: '',
    slug: '',
    title: { 'id-ID': '', 'en-US': '' },
    about: { 'id-ID': '', 'en-US': '' },
    requirements: [],
    tags: [],
    work_type: '',
    pay_min: 10,
    pay_max: 80,
    pay_currency: 'USD',
    pay_unit: 'task',
    apply_url: '',
    status: 'draft',
    expires_at: '',
    created_at: '',
    updated_at: ''
  },
  tags: []
})

export const initialPlatform: App.Platform = {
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

export const initialWorkType: App.WorkType = {
  code: '',
  name: { 'id-ID': '', 'en-US': '' },
  description: { 'id-ID': '', 'en-US': '' },
  sort_order: 10,
  created_at: '',
  updated_at: ''
}

export const toaster = $state({
  toasts: [] as App.Toast[]
})

export const addToast = ({ message = '', duration = 5000 }) => {
  const id = generateId()
  toaster.toasts.push({ id, message, duration, })
  return id
}
