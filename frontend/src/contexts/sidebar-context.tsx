"use client"

import { createContext, useContext, useState, useEffect, useCallback, useRef, type ReactNode } from "react"

export type SidebarMode = 'corporate-administration' | 'advanced-data-grid' | 'production-control-centre'

interface SidebarContextType {
  mode: SidebarMode
  setMode: (mode: SidebarMode) => void
  collapsed: boolean
  setCollapsed: (v: boolean) => void
  toggleCollapsed: () => void
  transitioning: boolean
  menuKey: number
  mobileOpen: boolean
  setMobileOpen: (v: boolean) => void
  activeSection: string | null
  setActiveSection: (s: string | null) => void
}

const SidebarContext = createContext<SidebarContextType>({
  mode: "corporate-administration",
  setMode: () => {},
  collapsed: false,
  setCollapsed: () => {},
  toggleCollapsed: () => {},
  transitioning: false,
  menuKey: 0,
  mobileOpen: false,
  setMobileOpen: () => {},
  activeSection: null,
  setActiveSection: () => {},
})

const MODES: SidebarMode[] = ["corporate-administration", "advanced-data-grid", "production-control-centre"]

export function SidebarModeProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<SidebarMode>("corporate-administration")
  const [collapsed, setCollapsed] = useState(false)
  const [transitioning, setTransitioning] = useState(false)
  const [menuKey, setMenuKey] = useState(0)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState<string | null>(null)
  const prevMode = useRef<SidebarMode>("corporate-administration")

  useEffect(() => {
    const saved = localStorage.getItem("sidebar-mode") as SidebarMode | null
    if (saved && (MODES as SidebarMode[]).includes(saved)) {
      setModeState(saved)
    }
  }, [])

  const setMode = useCallback((m: SidebarMode) => {
    if (m === mode) return
    prevMode.current = mode
    setActiveSection(null)
    setTransitioning(true)
    setTimeout(() => {
      setModeState(m)
      localStorage.setItem("sidebar-mode", m)
      setMenuKey((k) => k + 1)
      setTimeout(() => setTransitioning(false), 50)
    }, 120)
  }, [mode])



  const toggleCollapsed = useCallback(() => {
    setCollapsed((c) => !c)
  }, [])

  return (
    <SidebarContext.Provider
      value={{ mode, setMode, collapsed, setCollapsed, toggleCollapsed, transitioning, menuKey, mobileOpen, setMobileOpen, activeSection, setActiveSection }}
    >
      {children}
    </SidebarContext.Provider>
  )
}

export const useSidebarMode = () => useContext(SidebarContext)
