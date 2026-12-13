"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState, useMemo } from "react"
import { cn } from "@/lib/utils"
import { sidebarNav, findActiveSection, isUrlActive } from "@/lib/sidebar-nav"
import type { NavItem, NavSubItem } from "@/lib/sidebar-nav"
import { ChevronDown } from "lucide-react"
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from "@/components/ui/tooltip"
import * as LucideIcons from "lucide-react"

function Icon({ name, className }: { name: string; className?: string }) {
  const icons = LucideIcons as unknown as Record<string, React.ElementType>
  const C = icons[name]
  return C ? <C className={className} /> : null
}

export default function AdvancedDataGridNav({ activeSection, onSectionChange }: {
  activeSection: string | null
  onSectionChange: (s: string | null) => void
}) {
  const pathname = usePathname()
  const pathSection = useMemo(() => findActiveSection(pathname), [pathname])
  const currentSection = activeSection ?? pathSection

  return (
    <TooltipProvider delayDuration={200}>
    <nav className="flex flex-col items-center gap-0.5 py-4 px-1">
      {sidebarNav.map((group, idx) => {
        const isActive = currentSection === group.section
        const iconName = group.items[0]?.icon || "Folder"

        return (
          <div key={group.section} className="w-full flex flex-col items-center animate-slide-in" style={{ animationDelay: `${idx * 30}ms` }}>
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  onClick={() => onSectionChange(isActive ? null : group.section)}
                  className={cn(
                    "group relative flex items-center justify-center rounded-xl h-10 w-10 mx-auto transition-all duration-200 cursor-pointer",
                    isActive
                      ? "sidebar-active-l1"
                      : "text-sidebar-foreground hover:sidebar-hover-bg hover:sidebar-hover-text"
                  )}
                >
                  <Icon name={iconName} className="h-[20px] w-[20px] shrink-0" />
                  {isActive && (
                    <span className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-[3px] rounded-r-full bg-primary" />
                  )}
                </button>
              </TooltipTrigger>
              <TooltipContent
                side="right"
                className="px-3 py-1.5 text-sm font-medium border shadow-lg"
              >
                <span className="text-sm font-semibold">{group.section}</span>
              </TooltipContent>
            </Tooltip>
            {(idx + 1) % 3 === 0 && idx + 1 < sidebarNav.length && (
              <div className="my-1.5 h-px w-6 bg-border/40" />
            )}
          </div>
        )
      })}
    </nav>
    </TooltipProvider>
  )
}

export function AdvancedDataGridPanel({ section, itemLabel, onClose }: { section: string; itemLabel?: string; onClose: () => void }) {
  const group = sidebarNav.find((g) => g.section === section)
  const pathname = usePathname()
  const live = pathname.replace(/\/$/, "")
  const [initialPathname] = useState(() => {
    if (typeof window !== "undefined") {
      return window.location.pathname.replace(/\/$/, "")
    }
    return live
  })
  const [nestedOpen, setNestedOpen] = useState<Set<string>>(() => {
    if (!group) return new Set()
    const initial = new Set<string>()
    for (const item of group.items) {
      if (item.children && item.children.some((child) => isUrlActive(child, initialPathname))) {
        initial.add(item.label)
      }
    }
    return initial
  })

  if (!group) return null

  const filteredItems = itemLabel
    ? group.items.filter((i) => i.label === itemLabel)
    : group.items
  const parentItem = itemLabel ? group.items.find((i) => i.label === itemLabel) : null

  const toggleNested = (label: string) => {
    setNestedOpen((prev) => {
      const next = new Set(prev)
      if (next.has(label)) next.delete(label)
      else next.add(label)
      return next
    })
  }

  return (
    <div className="w-[240px] bg-background border-r border-border flex flex-col shrink-0 min-h-0 animate-in slide-in-from-left-1 duration-200 font-sans">
      <div className="px-4 py-3.5 border-b border-border shrink-0 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          {parentItem ? (
            <>
              <Icon name={parentItem.icon} className="h-4 w-4 text-primary" />
              <span className="text-sm font-semibold text-foreground">{parentItem.label}</span>
            </>
          ) : (
            <Icon name={group.items[0]?.icon || "Folder"} className="h-4 w-4 text-primary" />
          )}
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={onClose}
            className="flex h-6 w-6 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground transition-all cursor-pointer"
          >
            <span className="text-xs">✕</span>
          </button>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto scrollbar-thin px-3 py-3 space-y-0.5">
        {filteredItems.map((item, idx) => (
          <div key={item.label} className="animate-slide-in" style={{ animationDelay: `${idx * 40}ms` }}>
            {itemLabel ? (
              parentItem?.children?.map((child) => (
                <SubPanelItem key={child.href || child.label} item={child} onClose={onClose} initialPathname={initialPathname} depth={0} />
              ))
            ) : (
              <>
                {idx > 0 && !item.children && !group.items[idx - 1]?.children && (
                  <div className="h-px bg-border/40 my-0.5" />
                )}
                <PanelItem
                  item={item}
                  onClose={onClose}
                  initialPathname={initialPathname}
                  activePathname={live}
                  isNestedOpen={nestedOpen.has(item.label)}
                  onToggleNested={() => toggleNested(item.label)}
                />
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

function SubPanelItem({ item, onClose, initialPathname, depth = 0 }: {
  item: NavSubItem
  onClose: () => void
  initialPathname: string
  depth?: number
}) {
  const pathname = usePathname()
  const live = pathname.replace(/\/$/, "")
  const [open, setOpen] = useState(() => {
    if (!item.children) return false
    return item.children.some((child) => isUrlActive(child, initialPathname))
  })
  // Level 2 (depth=0) → bg-primary/10, Level 3 (depth=1) → bg-primary/15, Level 4 (depth=2+) → bg-primary/20
  const itemActiveClass = live === item.href
    ? depth === 0 ? "sidebar-active-l2"
      : depth === 1 ? "sidebar-active-l3"
      : "sidebar-active-l4"
    : "text-muted-foreground hover:sidebar-hover-bg hover:sidebar-hover-text"

  if (item.children && item.children.length > 0) {
    return (
      <div>
        <button
          onClick={() => setOpen(!open)}
          className={cn(
            "flex w-full items-center gap-2.5 rounded-lg text-sm transition-all duration-200 group cursor-pointer pr-3 py-1.5",
            itemActiveClass
          )}
          style={{ paddingLeft: `${12 + depth * 16}px` }}>
          <span className={cn(
            "h-1.5 w-1.5 shrink-0 rounded-full transition-all duration-200",
            live === item.href ? "bg-primary scale-125" : "bg-muted-foreground/30"
          )} />
          <span className="flex-1 text-left truncate">{item.label}</span>
          {item.badge && (
            <span className="ml-auto text-[10px] font-medium text-primary bg-primary/10 px-1.5 py-0.5 rounded">{item.badge}</span>
          )}
          <ChevronDown className={cn(
            "h-4 w-4 shrink-0 transition-transform duration-200 text-muted-foreground/50",
            open && "rotate-180"
          )} />
        </button>
        <div className={cn("grid transition-all duration-200", open ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
          <div className="overflow-hidden">
            <div className="space-y-0.5 pt-0.5">
              {item.children.map((child) => (
                <SubPanelItem key={child.href || child.label} item={child} onClose={onClose} initialPathname={initialPathname} depth={depth + 1} />
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <Link href={item.href!}
      className={cn(
        "flex items-center gap-2.5 rounded-lg text-sm transition-all duration-200 group pr-3 py-1.5",
        itemActiveClass
      )}
      style={{ paddingLeft: `${12 + depth * 16}px` }}>
      <span className={cn(
        "h-1.5 w-1.5 shrink-0 rounded-full transition-all duration-200",
        live === item.href ? "bg-primary scale-125" : "bg-muted-foreground/30"
      )} />
      <span className="truncate">{item.label}</span>
      {item.badge && (
        <span className="ml-auto text-[10px] font-medium text-primary bg-primary/10 px-1.5 py-0.5 rounded">{item.badge}</span>
      )}
    </Link>
  )
}

function PanelItem({ item, onClose, initialPathname, activePathname, isNestedOpen, onToggleNested }: {
  item: NavItem
  onClose: () => void
  initialPathname: string
  activePathname: string
  isNestedOpen: boolean
  onToggleNested: () => void
}) {
  if (item.children && item.children.length > 0) {
    const isActive = isUrlActive(item, activePathname)

    return (
      <div>
        <button
          onClick={onToggleNested}
          className={cn(
            "flex w-full items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all duration-200 group relative cursor-pointer",
            isActive ? "sidebar-active-l1" : "text-muted-foreground hover:sidebar-hover-bg hover:sidebar-hover-text"
          )}
        >
          <div className={cn(
            "flex h-7 w-7 items-center justify-center rounded-lg transition-all duration-200",
            isActive
              ? "bg-primary/10 text-primary"
              : "bg-muted text-muted-foreground/70 group-hover:bg-primary/10 group-hover:text-primary"
          )}>
            <Icon name={item.icon} className="h-3.5 w-3.5 shrink-0" />
          </div>
          <span className="flex-1 text-left truncate text-sm font-medium">{item.label}</span>
          {item.badge && (
            <span className="text-[10px] bg-primary/10 text-primary px-1.5 py-0.5 rounded font-semibold">{item.badge}</span>
          )}
          <ChevronDown className={cn(
            "h-4 w-4 shrink-0 transition-transform duration-200 text-muted-foreground/50",
            isNestedOpen && "rotate-180"
          )} />
          {isActive && (
            <span className="absolute left-0 top-1/2 -translate-y-1/2 h-4 w-[2.5px] rounded-r-full bg-primary" />
          )}
        </button>
        <div className={cn("grid transition-all duration-200", isNestedOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
          <div className="overflow-hidden">
            <div className="pl-6 space-y-0.5 pt-0.5">
              {item.children!.map((child: NavSubItem) => (
                <SubPanelItem key={child.href || child.label} item={child} onClose={onClose} initialPathname={initialPathname} depth={1} />
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!item.href) return null

  const active = activePathname === item.href

  return (
    <Link
      href={item.href}
      className={cn(
        "flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all duration-200 group relative",
        active ? "sidebar-active-l1" : "text-muted-foreground hover:sidebar-hover-bg hover:sidebar-hover-text"
      )}
    >
      <div className={cn(
        "flex h-7 w-7 items-center justify-center rounded-lg transition-all duration-200",
        active
          ? "bg-primary/10 text-primary"
          : "bg-muted text-muted-foreground/70 group-hover:bg-primary/10 group-hover:text-primary"
      )}>
        <Icon name={item.icon} className="h-3.5 w-3.5 shrink-0" />
      </div>
      <span className="truncate text-sm font-medium">{item.label}</span>
      {item.badge && (
        <span className="ml-auto text-[10px] bg-primary/10 text-primary px-1.5 py-0.5 rounded font-semibold">{item.badge}</span>
      )}
      {active && (
        <span className="absolute left-0 top-1/2 -translate-y-1/2 h-4 w-[2.5px] rounded-r-full bg-primary" />
      )}
    </Link>
  )
}
