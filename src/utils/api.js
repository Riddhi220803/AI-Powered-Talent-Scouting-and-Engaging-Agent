const API_BASE_URL = import.meta.env.VITE_API_URL || '/api'
const DIRECT_LOCAL_API_BASE_URL = import.meta.env.VITE_DIRECT_API_URL || 'http://localhost:5000'
const API_TIMEOUT_MS = Number(import.meta.env.VITE_API_TIMEOUT_MS || 10000)

export const apiUrl = (path) => `${API_BASE_URL}${path}`
const directApiUrl = (path) => `${DIRECT_LOCAL_API_BASE_URL}${path}`

const tryParseJson = async (res) => {
  const text = await res.text()
  if (!text) return null
  try {
    return JSON.parse(text)
  } catch {
    return null
  }
}

export const requestJson = async (path, options = {}) => {
  const call = async (url) => {
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), API_TIMEOUT_MS)
    const res = await fetch(url, {
      ...options,
      signal: controller.signal,
    }).finally(() => clearTimeout(timeout))
    const data = await tryParseJson(res)
    return { res, data }
  }

  try {
    const primary = await call(apiUrl(path))
    if (primary.res.ok) return primary.data

    // If proxy path is unavailable (common when frontend wasn't restarted), try direct backend.
    const proxyLikelyUnavailable = [404, 502, 503, 504].includes(primary.res.status)
    if (proxyLikelyUnavailable && API_BASE_URL === '/api') {
      const fallback = await call(directApiUrl(path))
      if (fallback.res.ok) return fallback.data

      const fallbackMessage =
        fallback.data?.error ||
        fallback.data?.message ||
        `Request failed with status ${fallback.res.status}`
      throw new Error(fallbackMessage)
    }

    const message =
      primary.data?.error ||
      primary.data?.message ||
      `Request failed with status ${primary.res.status}`
    throw new Error(message)
  } catch (err) {
    // Network-level failure on proxy path: retry direct localhost backend.
    if (API_BASE_URL === '/api') {
      try {
        const fallback = await call(directApiUrl(path))
        if (fallback.res.ok) return fallback.data

        const fallbackMessage =
          fallback.data?.error ||
          fallback.data?.message ||
          `Request failed with status ${fallback.res.status}`
        throw new Error(fallbackMessage)
      } catch {
        // fall through to original error
      }
    }
    if (err?.name === 'AbortError') {
      throw new Error(`Request timed out after ${API_TIMEOUT_MS / 1000}s`)
    }
    throw err
  }
}
