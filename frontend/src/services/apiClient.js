const API_URL = import.meta.env.VITE_API_URL || '/api'
export const USE_MOCK = import.meta.env.VITE_USE_MOCK !== 'false'

export const delay = (ms = 500) => new Promise((resolve) => setTimeout(resolve, ms))

function getToken() {
  return localStorage.getItem('afc-token') || null
}

async function request(method, path, body, options = {}) {
  const headers = { 'Content-Type': 'application/json', ...options.headers }
  const token = getToken()
  if (token) headers.Authorization = `Bearer ${token}`

  const res = await fetch(`${API_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
    signal: options.signal,
  })

  const isJson = res.headers.get('content-type')?.includes('application/json')
  const data = isJson ? await res.json() : null

  if (!res.ok) {
    const message = data?.message || `Request failed with status ${res.status}`
    const error = new Error(message)
    error.status = res.status
    error.data = data
    throw error
  }
  return data
}

export const api = {
  get: (path, options) => request('GET', path, undefined, options),
  post: (path, body, options) => request('POST', path, body, options),
  put: (path, body, options) => request('PUT', path, body, options),
  patch: (path, body, options) => request('PATCH', path, body, options),
  delete: (path, options) => request('DELETE', path, undefined, options),
}

export function throwIfMockDisabled() {
  if (!USE_MOCK) {
    throw new Error('This feature requires the backend to be running. Set VITE_USE_MOCK=true to use demo data.')
  }
}
