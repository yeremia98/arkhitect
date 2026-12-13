"use client"

import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from "react"
import { type Language, t as translate } from "@/lib/i18n"

interface I18nContextType {
  lang: Language
  setLang: (lang: Language) => void
  t: (key: string) => string
}

const I18nContext = createContext<I18nContextType | null>(null)

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>("en")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem("lang") as Language | null
    if (stored === "en" || stored === "id") {
      setLangState(stored)
      document.documentElement.lang = stored
    }
    setMounted(true)
  }, [])

  const setLang = useCallback((l: Language) => {
    setLangState(l)
    localStorage.setItem("lang", l)
    if (typeof document !== "undefined") {
      document.documentElement.lang = l
    }
  }, [])

  const tFn = useCallback((key: string) => translate(key, lang), [lang])

  // Prevent hydration mismatch
  if (!mounted) {
    return <I18nContext.Provider value={{ lang: "en", setLang, t: (k) => translate(k, "en") }}>{children}</I18nContext.Provider>
  }

  return (
    <I18nContext.Provider value={{ lang, setLang, t: tFn }}>
      {children}
    </I18nContext.Provider>
  )
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error("useI18n must be used within I18nProvider")
  return ctx
}
