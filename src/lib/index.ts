import { PRIVATE_API } from '$app/env/private'
import { error } from '@sveltejs/kit'
import { generatePseudonymPair } from './utils'

export const getEnvVar = (data: string) => {
  try {
    JSON.parse(data)
  } catch (e) {
    return data
  }
  return JSON.parse(data)
}

export const findAllByKey = (obj: Record<string, any>, keyToFind: string): any[] => {
  return Object.entries(obj).reduce((acc: any[], [key, value]) => {
    if (key === keyToFind) {
      return acc.concat(value);
    } else if (typeof value === 'object' && value !== null) {
      return acc.concat(findAllByKey(value, keyToFind))
    }
    return acc
  }, [])
}

const publicEnv = getEnvVar(PRIVATE_API),
  healthCheck = publicEnv.healthCheck,
  base = publicEnv.base,
  version = publicEnv.version

interface SendOptions {
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
  path: string
  data?: unknown
  token?: string
}

async function send({ method, path, data, token }: SendOptions): Promise<any> {
  const opts: RequestInit = { method, headers: {} }

  if (data) {
    (opts.headers as Record<string, string>)['Content-Type'] = 'application/json'
    opts.body = JSON.stringify(data)
  }

  if (token) {
    (opts.headers as Record<string, string>)['Authorization'] = `Bearer ${token}`
  }

  const prefix = (path.startsWith('/health') || path.startsWith('/admin')) ? base : `${base}${version}`
  const input = `${prefix}${path}`
  const res = await fetch(input, opts)
  const text = await res.text()

  if (res.ok) {
    return text ? JSON.parse(text) : {}
  }

  const errorMessage = text
    ? (findAllByKey(JSON.parse(text), 'cause')[0] || findAllByKey(JSON.parse(text), 'message')[0])
    : ''
  throw error(res.status, errorMessage)
}

export function get(path: string, token?: string): Promise<any> {
  return send({ method: 'GET', path, token })
}

export function del(path: string, token?: string): Promise<any> {
  return send({ method: 'DELETE', path, token })
}

export function post(path: string, data?: unknown, token?: string): Promise<any> {
  return send({ method: 'POST', path, data, token })
}

export function patch(path: string, data?: unknown, token?: string): Promise<any> {
  return send({ method: 'PATCH', path, data, token })
}

export function put(path: string, data?: unknown, token?: string): Promise<any> {
  return send({ method: 'PUT', path, data, token })
}

export const getHealthCheck = (): boolean => {
  return healthCheck
}

// Paths
const role = publicEnv.role,
  client = publicEnv.client,
  responseMode = publicEnv.responseMode,
  health = publicEnv.health,
  magicLink = publicEnv.magicLink,
  verify = publicEnv.verify,
  me = publicEnv.me,
  logout = publicEnv.logout,
  workTypes = publicEnv.workTypes,
  academy = publicEnv.academy,
  checks = publicEnv.checks,
  articles = publicEnv.articles,
  blog = publicEnv.blog,
  platforms = publicEnv.platforms,
  jobs = publicEnv.jobs,
  tags = publicEnv.tags,
  plans = publicEnv.plans

export type ApiResponse<T> = App.ApiSuccess<T> | App.ApiError

export const getHealth = async (): Promise<ApiResponse<App.Health>> => {
  const res = await get(health)
  return res
}

export const requestMagicLink = async (email: string) => {
  const data = { email, client }
  const res = await post(magicLink, data)
  return res
}

export const getVerify = async (token: string) => {
  const data = { token, response_mode: responseMode }
  const res = await post(verify, data)
  return res
}

export const getMe = async (token: string): Promise<ApiResponse<App.User>> => {
  const res = await get(me, token)
  return res
}

export const logOut = async (session: string) => {
  const res = await post(logout, {}, session)
  return res
}

export const getWorkTypes = async (token: string) => {
  const res = await get(workTypes, token)
  return res
}

export const addWorkType = async (workType: App.WorkType, token: string): Promise<ApiResponse<App.WorkType>> => {
  const { created_at, updated_at, ...workTypeRequest }: App.WorkType = workType
  const res = await post(`/${role}${workTypes}`, workTypeRequest, token)
  return res
}

export const getPlatforms = async (token: string): Promise<ApiResponse<App.Platform[]>> => {
  const res = await get(platforms, token)
  return res
}

export const addPlatform = async (platform: App.Platform, token: string): Promise<ApiResponse<App.Platform>> => {
  const { id, created_at, updated_at, ...platformRequest } = platform
  const res = await post(platforms, platformRequest, token)
  return res
}

export const editPlatform = async (platform: App.Platform, token: string): Promise<ApiResponse<App.Platform>> => {
  const { id, slug, created_at, updated_at, ...platformRequest } = platform
  const res = await patch(`${platforms}/${slug}`, platformRequest, token)
  return res
}

export const addJob = async (job: App.Job, token: string): Promise<ApiResponse<App.Job>> => {
  const { id, created_at, updated_at, tags, ...jobRequest } = job
  const data = { tags: tags.map((v) => v.slug), ...jobRequest }
  const res = await post(jobs, data, token)
  return res
}

export const getJobs = async (token: string): Promise<ApiResponse<App.Job[]>> => {
  const res = await get(jobs, token)
  return res
}

export const addTag = async (tag: App.Tag, token: string): Promise<ApiResponse<App.Tag>> => {
  const { id, created_at, updated_at, ...tagRequest } = tag
  const res = await post(tags, tagRequest, token)
  return res
}

export const getTags = async (token: string): Promise<ApiResponse<App.Tag[]>> => {
  const res = await get(tags, token)
  return res
}

export const getAiVibeChecks = async (token: string): Promise<ApiResponse<App.AiVibeCheck[]>> => {
  const res = await get(checks, token)
  return res
}

export const addAiVibeCheck = async (aiVibeCheck: App.AiVibeCheck, token: string): Promise<ApiResponse<App.AiVibeCheck>> => {
  const { id, published_at, created_at, updated_at, image_url, status, ...aiVibeCheckRequest } = aiVibeCheck
  const pseudonymPair = generatePseudonymPair()
  const pseudonym_a = pseudonymPair.first
  const pseudonym_b = pseudonymPair.second
  const data = { pseudonym_a, pseudonym_b, ...(image_url ? { image_url } : {}), ...aiVibeCheckRequest }
  const res = await post(checks, data, token)
  return res
}

export const publishAiVibeCheck = async (id: string, token: string): Promise<ApiResponse<App.AiVibeCheck>> => {
  const res = await post(`${checks}/${id}/publish`, {}, token)
  return res
}

export const getAcademyArticles = async (token: string): Promise<ApiResponse<App.Article[]>> => {
  const res = await get(`${articles}?kind=academy`, token)
  return res
}

export const getArticles = async (token: string): Promise<ApiResponse<App.Article[]>> => {
  const res = await get(`${articles}?kind=blog`, token)
  return res
}

export const getPlans = async (token: string): Promise<ApiResponse<App.Plan[]>> => {
  const res = await get(plans, token)
  return res
}