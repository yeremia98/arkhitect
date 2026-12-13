"use client"

import { useEffect, useState, useCallback } from "react"

export type ThemeMode = "light" | "dark" | "system"

function getSystemTheme(): "light" | "dark" {
  if (typeof window === "undefined") return "light"
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
}

function getStoredTheme(): ThemeMode | null {
  if (typeof window === "undefined") return null
  return localStorage.getItem("theme-mode") as ThemeMode | null
}

export function useTheme() {
  const [mode, setMode] = useState<ThemeMode>("system")
  const [resolved, setResolved] = useState<"light" | "dark">("light")
  const [mounted, setMounted] = useState(false)

  // Bootstrap: load stored preference, then apply
  useEffect(() => {
    const stored = getStoredTheme()
    const initial = stored || "system"
    setMode(initial)
    setResolved(initial === "system" ? getSystemTheme() : initial)
    setMounted(true)
  }, [])

  // Apply .dark class when resolved theme changes
  useEffect(() => {
    if (!mounted) return
    const isDark = resolved === "dark"

    // Prevent FOUC with a transition guard
    const guard = document.createElement("style")
    guard.id = "theme-transition-guard"
    guard.textContent = "*,*::before,*::after{transition:none!important}"
    document.head.appendChild(guard)

    document.documentElement.classList.toggle("dark", isDark)

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        document.getElementById("theme-transition-guard")?.remove()
      })
    })
  }, [resolved, mounted])

  // Listen for system preference changes when mode is "system"
  useEffect(() => {
    if (mode !== "system") return
    const mq = window.matchMedia("(prefers-color-scheme: dark)")
    const handler = () => setResolved(mq.matches ? "dark" : "light")
    mq.addEventListener("change", handler)
    return () => mq.removeEventListener("change", handler)
  }, [mode])

  const setTheme = useCallback((newMode: ThemeMode) => {
    setMode(newMode)
    localStorage.setItem("theme-mode", newMode)
    setResolved(newMode === "system" ? getSystemTheme() : newMode)
  }, [])

  const toggleTheme = useCallback(() => {
    setTheme(resolved === "dark" ? "light" : "dark")
  }, [resolved, setTheme])

  return { mode, theme: resolved, toggleTheme, setTheme, mounted }
}
