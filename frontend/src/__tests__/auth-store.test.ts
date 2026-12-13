import { describe, it, expect, vi, beforeEach } from "vitest"
import { useAuthStore } from "@/lib/stores/auth-store"

const mockLoginResponse = {
  access_token: "real-jwt-token-abc123",
  user: {
    id: "1",
    email: "admin@arkhi.co.id",
    name: "Admin",
    role: "admin",
  },
}

describe("AuthStore", () => {
  beforeEach(() => {
    vi.restoreAllMocks()
    localStorage.clear()
    useAuthStore.setState({
      user: null,
      token: null,
      isAuthenticated: false,
    })
  })

  it("calls the backend /auth/login endpoint with email and password", async () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(JSON.stringify(mockLoginResponse), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      })
    )

    const { login } = useAuthStore.getState()
    await login("admin@arkhi.co.id", "password123")

    expect(fetchSpy).toHaveBeenCalledOnce()
    const [url, options] = fetchSpy.mock.calls[0]
    expect(url).toContain("/auth/login")
    expect(options?.method).toBe("POST")
    expect(options?.body).toBe(
      JSON.stringify({ email: "admin@arkhi.co.id", password: "password123" })
    )
  })

  it("stores the real JWT access_token from the backend", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(JSON.stringify(mockLoginResponse), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      })
    )

    const { login } = useAuthStore.getState()
    await login("admin@arkhi.co.id", "password123")

    const { token } = useAuthStore.getState()
    expect(token).toBe("real-jwt-token-abc123")
  })

  it("stores user data from the backend response", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(JSON.stringify(mockLoginResponse), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      })
    )

    const { login } = useAuthStore.getState()
    await login("admin@arkhi.co.id", "password123")

    const { user, isAuthenticated } = useAuthStore.getState()
    expect(isAuthenticated).toBe(true)
    expect(user).toEqual({
      id: "1",
      name: "Admin",
      email: "admin@arkhi.co.id",
      role: "admin",
      initials: "A",
    })
  })

  it("throws on invalid credentials", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          message: "Kombinasi email dan password tidak cocok.",
          error: "Unauthorized",
          statusCode: 401,
        }),
        { status: 401, headers: { "Content-Type": "application/json" } }
      )
    )

    const { login } = useAuthStore.getState()
    await expect(login("wrong@example.com", "bad")).rejects.toThrow(
      "Kombinasi email dan password tidak cocok."
    )

    const { token, isAuthenticated } = useAuthStore.getState()
    expect(token).toBeNull()
    expect(isAuthenticated).toBe(false)
  })

  it("does not store a mock token", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(JSON.stringify(mockLoginResponse), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      })
    )

    const { login } = useAuthStore.getState()
    await login("admin@arkhi.co.id", "password123")

    const { token } = useAuthStore.getState()
    expect(token).not.toContain("mock-token")
    expect(token).not.toContain("xxx")
  })
})
