import { getEntry } from './i18n'
import t9n from './i18n/i18n'
import { generateId } from "./utils"
import { createSubscriber } from 'svelte/reactivity'

/**
 * Reactive "now". Reading `clock.now` inside an effect/template/$derived
 * subscribes to a timer that only runs while something is actually reading it.
 */
class Clock {
  #subscribe = createSubscriber((update) => {
    const id = setInterval(update, 30_000)
    return () => clearInterval(id)
  })

  get now(): number {
    this.#subscribe()
    return Date.now()
  }
}

export const clock = new Clock()

type AppState = {
  theme: string
  locale: string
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
  tags: App.Tag[],
  article: App.Article,
  articles: App.Article[],
  posts: App.Article[],
  check: App.AiVibeCheck,
  checks: App.AiVibeCheck[],
  plans: App.Plan[]
}

export const app = $state<AppState>({
  theme: 'light',
  locale: 'en-US',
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
  tags: [],
  articles: [],
  posts: [],
  article: {
    id: '',
    type: '',
    schema_version: '1.0',
    kind: '',
    slug: '',
    title: { 'id-ID': '', 'en-US': '' },
    summary: { 'id-ID': '', 'en-US': '' },
    description: { 'id-ID': '', 'en-US': '' },
    cover_url: '',
    youtube_id: '',
    body_md: { 'id-ID': '', 'en-US': '' },
    blocks: [],
    estimated_minutes: 0,
    tags: [],
    difficulty: '',
    show_progress: false,
    allow_interaction: false,
    excerpt: '',
    platform_id: '',
    status: '',
    is_featured: false,
    published_at: '',
    author_id: '',
    access: '',
    created_at: '',
    updated_at: ''
  },
  check: {
    id: '',
    slug: '',
    title: { 'id-ID': '', 'en-US': '' },
    prompt: { 'id-ID': '', 'en-US': '' },
    response_a: { 'id-ID': '', 'en-US': '' },
    response_b: { 'id-ID': '', 'en-US': '' },
    model_a: '',
    model_b: '',
    image_url: '',
    status: '',
    published_at: '',
    updated_at: '',
    created_at: ''
  },
  checks: [],
  plans: []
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

export const initialArticle: App.Article = {
  id: '',
  type: '',
  schema_version: '1.0',
  kind: '',
  slug: '',
  title: { 'id-ID': '', 'en-US': '' },
  summary: { 'id-ID': '', 'en-US': '' },
  description: { 'id-ID': '', 'en-US': '' },
  cover_url: '',
  youtube_id: '',
  body_md: { 'id-ID': '', 'en-US': '' },
  blocks: [],
  estimated_minutes: 0,
  tags: [],
  difficulty: '',
  show_progress: false,
  allow_interaction: false,
  excerpt: '',
  platform_id: '',
  status: '',
  is_featured: false,
  published_at: '',
  author_id: '',
  access: '',
  created_at: '',
  updated_at: ''
}

export const initialBlocks: App.Block[] = [
  {
    type: 'paragraph',
    text: {
      'id-ID': 'Bandingkan setiap respons dengan instruksi dan bukti yang tersedia.',
      'en-US': 'Compare each response with the instructions and available evidence.'
    },
    preview: true
  },
  {
    type: 'heading',
    level: 2,
    text: { 'id-ID': 'Tujuan pembelajaran', 'en-US': 'Learning objectives' },
    preview: true
  }
]

export const initialAiVibeCheck = {
  id: '',
  slug: '',
  title: { 'id-ID': '', 'en-US': '' },
  prompt: { 'id-ID': '', 'en-US': '' },
  response_a: { 'id-ID': '', 'en-US': '' },
  response_b: { 'id-ID': '', 'en-US': '' },
  model_a: '',
  model_b: '',
  image_url: '',
  status: '',
  published_at: '',
  updated_at: '',
  created_at: ''
}

export const toaster = $state({
  toasts: [] as App.Toast[]
})

export const addToast = ({ message = '', duration = 10000 }) => {
  const id = generateId()
  toaster.toasts.push({ id, message, duration, })
  return id
}

const localized = $derived.by(() => {
  return t9n[app.locale as keyof typeof i18n]
})

const getI18n = $derived.by(() => {
  return <Path extends string>(path: Path) => getEntry(path, localized)
})

export const i18n = <Path extends string>(path: Path) => {
  return getI18n(path)
}