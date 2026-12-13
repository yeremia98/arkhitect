"use client"

import { cn } from "@/lib/utils"
import { useSidebarMode, type SidebarMode } from "@/contexts/sidebar-context"
import { Menu, X, PanelLeft, ChevronDown } from "lucide-react"
import { useState, useEffect, useRef } from "react"
import { usePathname } from "next/navigation"
import Link from "next/link"
import CorporateAdminNav from "./sidebar-nav-corporate-administration"
import { AdvancedDataGridPanel } from "./sidebar-nav-advanced-data-grid"
import { MegaTooltip } from "./sidebar-nav-production-control-centre"
import { sidebarNav, isUrlActive } from "@/lib/sidebar-nav"
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from "@/components/ui/tooltip"
import * as LucideIcons from "lucide-react"

function Icon({ name, className }: { name: string; className?: string }) {
  const icons = LucideIcons as unknown as Record<string, React.ElementType>
  const C = icons[name]
  return C ? <C className={className} /> : null
}

const menuRegistry = {
  "corporate-administration": sidebarNav,
  "advanced-data-grid": sidebarNav,
  "production-control-centre": sidebarNav,
}

const modeMeta: Record<SidebarMode, { label: string; desc: string }> = {
  "corporate-administration": { label: "Corporate Administration", desc: "Minimalist clean layout" },
  "advanced-data-grid": { label: "Advanced Data Grid", desc: "Rich modern widgets" },
  "production-control-centre": { label: "Production Control Centre", desc: "Enterprise business grid" },
}

function ModeSwitcher() {
  const { mode, setMode, collapsed } = useSidebarMode()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    if (open) document.addEventListener("mousedown", handleClick)
    return () => document.removeEventListener("mousedown", handleClick)
  }, [open])

  const isNarrowMode = mode === "production-control-centre" || mode === "advanced-data-grid"

  return (
    <div ref={ref} className={cn("relative", isNarrowMode ? "px-1 pb-1" : "px-3 pb-3")}>
      <button
        onClick={() => setOpen(!open)}
        className={cn(
          "flex items-center rounded-lg border border-sidebar-border/30 text-sidebar-foreground/60 transition-all duration-200 ease-in-out hover:border-sidebar-border/60 hover:text-sidebar-foreground/80 cursor-pointer",
          isNarrowMode ? "mx-auto justify-center p-2" : "w-full gap-2 px-3 py-2 text-xs"
        )}
        title={isNarrowMode ? "Change Menu Style" : undefined}
      >
        <PanelLeft className="h-3.5 w-3.5 shrink-0" />
        {!isNarrowMode && (
          <>
            <span className="flex-1 text-left">{modeMeta[mode].label}</span>
            <ChevronDown className={cn("h-4 w-4 transition-transform duration-300 ease-in-out", open && "rotate-180")} />
          </>
        )}
      </button>
      {open && (
        <div className={cn(
          "overflow-hidden rounded-xl border border-sidebar-border/30 bg-sidebar p-1.5 shadow-2xl backdrop-blur-xl animate-in fade-in slide-in-from-bottom-2 duration-200",
          isNarrowMode ? "absolute bottom-0 left-full z-50 ml-2 w-52" : "absolute bottom-full left-3 right-3 mb-1.5"
        )}>
          {(Object.keys(modeMeta) as SidebarMode[]).map((m) => (
            <button
              key={m}
              onClick={() => { setMode(m); setOpen(false) }}
              className={cn(
                "flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-xs transition-all duration-150 cursor-pointer",
                m === mode ? "bg-primary/15 text-primary font-medium" : "text-sidebar-foreground/60 hover:sidebar-hover-bg hover:text-sidebar-foreground"
              )}
            >
              <div className={cn("flex h-7 w-7 items-center justify-center rounded-md", m === mode ? "bg-primary/20" : "bg-sidebar-accent")}>
                <span className={cn("h-2.5 w-2.5 rounded-full transition-all duration-150", m === mode ? "bg-primary" : "bg-sidebar-foreground/30")} />
              </div>
              <div className="flex-1">
                <div className="text-sm font-medium">{modeMeta[m].label}</div>
                <div className="text-[10px] text-sidebar-foreground/40">{modeMeta[m].desc}</div>
              </div>
              <span className={cn("rounded-full px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider", m === mode ? "bg-primary/20 text-primary" : "bg-sidebar-accent text-sidebar-foreground/40")}>
                {menuRegistry[m].length} groups
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}



export default function Sidebar() {
  const { mode, collapsed, toggleCollapsed, transitioning, menuKey, mobileOpen, setMobileOpen } = useSidebarMode()
  const pathname = usePathname()
  const live = pathname.replace(/\/$/, "")
  const [initialPathname] = useState(() => {
    if (typeof window !== "undefined") {
      return window.location.pathname.replace(/\/$/, "")
    }
    return live
  })

  const [panelItem, setPanelItem] = useState<{ section: string; label: string } | null>(() => {
    if (mode !== "advanced-data-grid") return null
    for (const group of sidebarNav) {
      for (const item of group.items) {
        if (isUrlActive(item, initialPathname)) {
          return { section: group.section, label: item.label }
        }
      }
    }
    return null
  })
  const [pcgSection, setPcgSection] = useState<string | null>(() => {
    if (mode !== "production-control-centre") return null
    for (const group of sidebarNav) {
      for (const item of group.items) {
        if (isUrlActive(item, initialPathname)) {
          return group.section
        }
      }
    }
    return null
  })
  const [pcgLabel, setPcgLabel] = useState<string | null>(() => {
    if (mode !== "production-control-centre") return null
    for (const group of sidebarNav) {
      for (const item of group.items) {
        if (isUrlActive(item, initialPathname)) {
          return item.label
        }
      }
    }
    return null
  })
  const [pcgTriggerEl, setPcgTriggerEl] = useState<HTMLElement | null>(null)
  const sidebarScrollRef = useRef<HTMLDivElement>(null)
  const isMiniBar = mode === "production-control-centre" || mode === "advanced-data-grid"
  const isCollapsed = mode === "corporate-administration" && collapsed

  const sidebarWidth = isCollapsed ? "w-20" : (isMiniBar ? "w-[60px]" : "w-64")
  const isNarrow = isMiniBar || isCollapsed

  const sidebarColors = "bg-sidebar text-sidebar-foreground border-r border-border/60 font-sans shadow-sm shadow-black/10 dark:shadow-white/5"

  interface FlatItem {
    section: string
    label: string
    icon: string
    href: string
    children: boolean
  }

  const flatItems: FlatItem[] = []
  for (const group of sidebarNav) {
    for (const item of group.items) {
      flatItems.push({
        section: group.section,
        label: item.label,
        icon: item.icon,
        href: item.href || (item.children?.[0]?.href) || "#",
        children: !!(item.children && item.children.length > 0),
      })
    }
  }

  function handleNavClick(item: FlatItem, e: React.MouseEvent<HTMLButtonElement>) {
    if (mode === "corporate-administration") {
      toggleCollapsed()
    } else if (mode === "advanced-data-grid") {
      setPanelItem(prev =>
        prev?.label === item.label ? null : { section: item.section, label: item.label }
      )
    } else if (mode === "production-control-centre") {
      setPcgSection(item.section)
      setPcgLabel(item.label)
      setPcgTriggerEl(e.currentTarget as HTMLElement)
    }
  }

  function handlePcgClose() {
    setPcgSection(null)
    setPcgLabel(null)
    setPcgTriggerEl(null)
  }

  useEffect(() => {
    const el = sidebarScrollRef.current
    if (!el || !pcgLabel) return
    function onScroll() { handlePcgClose() }
    el.addEventListener("scroll", onScroll, { passive: true })
    return () => el.removeEventListener("scroll", onScroll)
  }, [pcgLabel])

  function matchActive(item: FlatItem): boolean {
    if (mode === "advanced-data-grid" && panelItem?.label === item.label) return true
    if (mode === "production-control-centre" && pcgLabel === item.label) return true
    for (const group of sidebarNav) {
      for (const navItem of group.items) {
        if (navItem.label === item.label) {
          return isUrlActive(navItem, live)
        }
      }
    }
    return false
  }

  const sidebarContent = (
    <div className={cn("flex h-full flex-col transition-all duration-300 ease-in-out", sidebarColors, isNarrow && "items-center")}>
      <div className="flex h-16 items-center justify-center border-b border-sidebar-border shrink-0">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-sm font-bold text-white">A</span>
      </div>
      {isNarrow ? (
        <div ref={sidebarScrollRef} className="flex-1 min-h-0 overflow-y-auto scrollbar-thin py-4 px-1">
          <TooltipProvider delayDuration={200}>
            <nav className="flex flex-col items-center gap-0.5">
              {flatItems.map((item) => {
                const isActive = matchActive(item)
                const hasChildren = item.children
                const linkClass = cn(
                  "group relative flex items-center justify-center rounded-xl h-10 w-10 mx-auto transition-all duration-200 cursor-pointer",
                  isActive
                    ? "sidebar-active-l1"
                    : "text-sidebar-foreground hover:sidebar-hover-bg hover:sidebar-hover-text"
                )
                return (
                  <Tooltip key={item.label}>
                    <TooltipTrigger asChild>
                      {hasChildren ? (
                        <button
                          onClick={(e) => handleNavClick(item, e)}
                          className={linkClass}
                        >
                          <Icon name={item.icon} className="h-[20px] w-[20px] shrink-0" />
                          {isActive && (
                            <span className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-[3px] rounded-r-full bg-primary" />
                          )}
                        </button>
                      ) : (
                        <Link
                          href={item.href}
                          className={linkClass}
                        >
                          <Icon name={item.icon} className="h-[20px] w-[20px] shrink-0" />
                          {isActive && (
                            <span className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-[3px] rounded-r-full bg-primary" />
                          )}
                        </Link>
                      )}
                    </TooltipTrigger>
                    <TooltipContent side="right" className="px-3 py-1.5 text-sm font-medium border shadow-lg">
                      <span className="text-sm font-semibold">{item.label}</span>
                    </TooltipContent>
                  </Tooltip>
                )
              })}
            </nav>
          </TooltipProvider>
        </div>
      ) : (
        <div className={cn("flex-1 min-h-0 transition-all duration-300 ease-in-out", transitioning ? "opacity-0" : "opacity-100")}>
          <div key={menuKey} className="h-full overflow-y-auto scrollbar-thin">
            <CorporateAdminNav />
          </div>
        </div>
      )}
    </div>
  )

  return (
    <>
      <style>{`@media (max-width:1023px){#sidebar-desktop{display:none!important}}`}</style>
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className={cn("fixed left-4 top-[18px] z-50 flex h-7 w-7 items-center justify-center rounded-md text-white transition-all duration-200 ease-in-out hover:scale-105 active:scale-95 lg:hidden bg-primary cursor-pointer")}
        aria-label="Toggle sidebar"
      >
        {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
      </button>
      <aside id="sidebar-desktop" className={cn("lg:flex lg:flex-col lg:shrink-0 transition-all duration-300 ease-in-out", sidebarWidth)}>
        {sidebarContent}
      </aside>
      {mode === "advanced-data-grid" && panelItem && (
        <div className="hidden lg:flex">
          <AdvancedDataGridPanel section={panelItem.section} itemLabel={panelItem.label} onClose={() => setPanelItem(null)} />
        </div>
      )}
      {mode === "production-control-centre" && pcgSection && pcgLabel && (
        <MegaTooltip section={pcgSection} parentLabel={pcgLabel} onClose={handlePcgClose} triggerEl={pcgTriggerEl} />
      )}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200" onClick={() => setMobileOpen(false)} />
          <div className="absolute left-0 top-0 h-full w-64 shadow-2xl bg-sidebar text-sidebar-foreground border-r border-border/60 font-sans animate-in slide-in-from-left duration-300 ease-out">
            <div className="flex h-16 items-center justify-center border-b border-sidebar-border shrink-0">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-sm font-bold text-white">A</span>
            </div>
            <div className="flex-1 overflow-y-auto scrollbar-thin">
              <CorporateAdminNav />
            </div>
          </div>
        </div>
      )}
    </>
  )
}
