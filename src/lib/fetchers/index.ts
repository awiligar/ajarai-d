import type { ApiResponse } from "#lib"

export const fetcher = async (path: string, data: any, method = "POST") => {
  const headers = { "Content-Type": "application/json" }
  const formattedData: any = { method, headers }

  if (method !== "GET" && method !== "HEAD" && data) {
    formattedData.body = JSON.stringify(data)
  }

  const result = await fetch(`/api/${path}`, formattedData)

  return await result.json()
}

export const fetchShowHealthCheck = async (): Promise<boolean> => {
  const res = await fetcher('show-health-check', {}, 'GET')
  return res as boolean
}

export const fetchHealth = async (): Promise<ApiResponse<App.Health>> => {
  const res = await fetcher('get-health', {}, 'GET')
  return res as ApiResponse<App.Health>
}

export const fetchMe = async (): Promise<App.User> => {
  const res = await fetcher('auth/me', {}, 'GET')
  return res as App.User
}

export const fetchAddWorkType = async (request: any): Promise<ApiResponse<App.WorkType>> => {
  const res = await fetcher('add-work-type', request)
  return res as ApiResponse<App.WorkType>
}

export const fetchAddPlatform = async (request: any): Promise<ApiResponse<App.Platform>> => {
  const res = await fetcher('add-platform', request)
  return res as ApiResponse<App.Platform>
}

export const fetchEditPlatform = async (request: any): Promise<ApiResponse<App.Platform>> => {
  const res = await fetcher('edit-platform', request)
  return res as ApiResponse<App.Platform>
}

export const fetchAddTag = async (request: any): Promise<ApiResponse<App.Tag>> => {
  const res = await fetcher('add-tag', request)
  return res as ApiResponse<App.Tag>
}

export const fetchAddJob = async (request: any): Promise<ApiResponse<App.Job>> => {
  const res = await fetcher('add-job', request)
  return res as ApiResponse<App.Job>
}

export const fetchAddAiVibeCheck = async (request: any): Promise<ApiResponse<App.AiVibeCheck>> => {
  const res = await fetcher('add-ai-vibe-check', request)
  return res as ApiResponse<App.AiVibeCheck>
}

export const fetchPublishAiVibeCheck = async (request: any): Promise<ApiResponse<App.AiVibeCheck>> => {
  const res = await fetcher('publish-ai-vibe-check', request)
  return res as ApiResponse<App.AiVibeCheck>
}
