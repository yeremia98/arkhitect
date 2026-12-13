"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"
import Cookies from "js-cookie" // 1. Import js-cookie

export interface User {
  id: string
  name: string
  email: string
  role: "admin" | "manager" | "supervisor" | "staff" | "finance" | "viewer"
  avatar?: string
  initials: string
}

interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => void;
  updateUser: (user: Partial<User>) => void
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase()
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000"

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,

      login: async (email: string, password: string) => {
        const res = await fetch(`${API_URL}/auth/login`, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ email, password }),
        })

        const body = await res.json().catch(() => ({}))

        if (!res.ok) {
          throw new Error(body.message || "Login gagal")
        }

        const token = body.access_token

        // 2. Simpan token ke Cookie agar bisa dibaca Next.js Middleware
        Cookies.set("token", token, { expires: 7, path: "/" })

        set({
          token: token,
          user: {
            id: body.user.id,
            name: body.user.name,
            email: body.user.email,
            role: body.user.role,
            initials: getInitials(body.user.name),
          },
          isAuthenticated: true,
        })
      },

      logout: () => {
        // 3. Hapus Cookie saat user Logout
        Cookies.remove("token", { path: "/" })
        set({ user: null, token: null, isAuthenticated: false })

        if (typeof window !== "undefined") {
          window.location.href = "/login"
        }
      },

      updateUser: (partial) =>
        set((state) => ({
          user: state.user ? { ...state.user, ...partial } : null,
        })),
    }),
    { name: "auth-storage" } 
  )
)