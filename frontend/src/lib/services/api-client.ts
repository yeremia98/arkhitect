const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000"

class ApiError extends Error {
  status: number
  errors?: Record<string, string[]>

  constructor(message: string, status: number, errors?: Record<string, string[]>) {
    super(message)
    this.name = "ApiError"
    this.status = status
    this.errors = errors
  }
}

async function request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const token = typeof window !== "undefined" ? localStorage.getItem("auth-storage") : null
  let parsedToken: string | null = null
  if (token) {
    try {
      const parsed = JSON.parse(token)
      parsedToken = parsed?.state?.token || null
    } catch { /* ignore */ }
  }

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    Accept: "application/json",
    ...(options.headers as Record<string, string>),
  }
  if (parsedToken) headers["Authorization"] = `Bearer ${parsedToken}`

  const res = await fetch(`${BASE_URL}${endpoint}`, { ...options, headers })

  if (!res.ok) {
    const body = await res.json().catch(() => ({}))
    throw new ApiError(body.message || res.statusText, res.status, body.errors)
  }

  const contentType = res.headers.get("content-type")
  if (!contentType?.includes("application/json")) return undefined as T

  const json = await res.json()

  if (json && typeof json === "object" && "data" in json) return json.data as T

  return json as T
}

export const api = {
  get: <T>(endpoint: string) => request<T>(endpoint),
  post: <T>(endpoint: string, body?: unknown) =>
    request<T>(endpoint, { method: "POST", body: body ? JSON.stringify(body) : undefined }),
  put: <T>(endpoint: string, body?: unknown) =>
    request<T>(endpoint, { method: "PUT", body: body ? JSON.stringify(body) : undefined }),
  patch: <T>(endpoint: string, body?: unknown) =>
    request<T>(endpoint, { method: "PATCH", body: body ? JSON.stringify(body) : undefined }),
  delete: <T>(endpoint: string) => request<T>(endpoint, { method: "DELETE" }),
}

export { ApiError }
