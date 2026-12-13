const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000"

function getToken(): string | null {
  if (typeof window === "undefined") return null
  const raw = localStorage.getItem("auth-storage")
  if (!raw) return null
  try {
    const parsed = JSON.parse(raw)
    return parsed?.state?.token || null
  } catch {
    return null
  }
}

export async function customFetch<T>(
  url: string,
  options?: RequestInit
): Promise<T> {
  const token = getToken()
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    Accept: "application/json",
    ...(options?.headers as Record<string, string>),
  }
  if (token) headers["Authorization"] = `Bearer ${token}`

  const res = await fetch(`${BASE_URL}${url}`, { ...options, headers })

  if (!res.ok) {
    const body = await res.json().catch(() => ({}))
    const error = new Error(body.message || res.statusText) as Error & {
      status: number
      errors?: Record<string, string[]>
    }
    error.status = res.status
    error.errors = body.errors
    throw error
  }

  const contentType = res.headers.get("content-type")
  if (!contentType?.includes("application/json")) {
    return { data: undefined, status: res.status, headers: res.headers } as unknown as T
  }

  const json = await res.json()

  return { data: json, status: res.status, headers: res.headers } as unknown as T
}
