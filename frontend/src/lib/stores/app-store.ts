"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"

export type ThemeMode = "light" | "dark" | "system"

interface AppState {
  theme: ThemeMode
  sidebarCollapsed: boolean
  sidebarMode: string
  setTheme: (theme: ThemeMode) => void
  toggleSidebar: () => void
  setSidebarMode: (mode: string) => void
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      theme: "light",
      sidebarCollapsed: false,
      sidebarMode: "corporate-administration",

      setTheme: (theme) => {
        set({ theme })
        if (typeof window !== "undefined") {
          document.documentElement.classList.toggle("dark", theme === "dark")
        }
      },

      toggleSidebar: () =>
        set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),

      setSidebarMode: (mode) => set({ sidebarMode: mode }),
    }),
    { name: "app-storage" }
  )
)
