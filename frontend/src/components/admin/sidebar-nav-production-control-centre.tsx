"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState, useEffect } from "react"
import { cn } from "@/lib/utils"
import { sidebarNav, isUrlActive } from "@/lib/sidebar-nav"
import type { NavSubItem } from "@/lib/sidebar-nav"
import { ChevronDown, X, LayoutDashboard } from "lucide-react"
import * as LucideIcons from "lucide-react"

function Icon({ name, className }: { name: string; className?: string }) {
  const icons = LucideIcons as unknown as Record<string, React.ElementType>
  const C = icons[name]
  return C ? <C className={className} /> : null
}

function MegaSubItem({ item, initialPathname, depth = 0 }: { item: NavSubItem; initialPathname: string; depth?: number }) {
  const pathname = usePathname()
  const live = pathname.replace(/\/$/, "")
  const [open, setOpen] = useState(() => {
    if (!item.children) return false
    return item.children.some((child) => isUrlActive(child, initialPathname))
  })
  const active = live === item.href
  const indent = depth + 1

  if (item.children && item.children.length > 0) {
    return (
      <div>
        <button
          onClick={() => setOpen(!open)}
          className={cn(
            "group flex w-full items-center gap-2.5 rounded-lg text-sm transition-all duration-200 cursor-pointer",
            active
              ? depth === 0 ? "sidebar-active-l2"
                : depth === 1 ? "sidebar-active-l3"
                : "sidebar-active-l4"
              : "text-foreground/70 hover:bg-muted/70 hover:text-foreground",
            depth <= 1 ? "py-2" : "py-1.5"
          )}
          style={{ paddingLeft: `${12 + indent * 12}px` }}
        >
          <span className={cn(
            "shrink-0 rounded-full transition-all duration-200",
            active
              ? "size-1.5 bg-primary ring-2 ring-primary/20"
              : "size-1 bg-foreground/20 group-hover:bg-foreground/40"
          )} />
          <span className="flex-1 text-left truncate text-[13px]">{item.label}</span>
          {item.badge && (
            <span className="text-[10px] font-semibold text-primary bg-primary/10 dark:bg-primary/15 px-1.5 py-0.5 rounded-md">{item.badge}</span>
          )}
          <ChevronDown className={cn(
            "size-3 shrink-0 text-foreground/20 group-hover:text-foreground/40 transition-all duration-200",
            open && "rotate-180"
          )} />
        </button>
        <div className={cn("grid transition-all duration-200", open ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
          <div className="overflow-hidden">
            <div className="space-y-0.5 pt-0.5 pb-0.5 ml-1.5 border-l border-border/50">
              {item.children.map((child) => (
                <MegaSubItem key={child.href || child.label} item={child} initialPathname={initialPathname} depth={depth + 1} />
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <Link
      href={item.href!}
      className={cn(
        "group flex items-center gap-2.5 rounded-lg text-sm transition-all duration-200",
        active
          ? depth === 0 ? "sidebar-active-l2"
            : depth === 1 ? "sidebar-active-l3"
            : "sidebar-active-l4"
          : "text-foreground/70 hover:bg-muted/70 hover:text-foreground",
        depth <= 1 ? "py-2" : "py-1.5"
      )}
      style={{ paddingLeft: `${12 + indent * 12}px` }}
    >
      <span className={cn(
        "shrink-0 rounded-full transition-all duration-200",
        active
          ? "size-1.5 bg-primary ring-2 ring-primary/20"
          : "size-1 bg-foreground/20 group-hover:bg-foreground/40"
      )} />
      <span className="flex-1 truncate text-[13px]">{item.label}</span>
      {item.badge && (
        <span className="text-[10px] font-semibold text-primary bg-primary/10 dark:bg-primary/15 px-1.5 py-0.5 rounded-md">{item.badge}</span>
      )}
    </Link>
  )
}

export function MegaTooltip({ section, parentLabel, onClose, triggerEl }: {
  section: string
  parentLabel: string
  onClose: () => void
  triggerEl: HTMLElement | null
}) {
  const pathname = usePathname()
  const live = pathname.replace(/\/$/, "")
  const [initialPathname] = useState(() => {
    if (typeof window !== "undefined") {
      return window.location.pathname.replace(/\/$/, "")
    }
    return live
  })
  const [position, setPosition] = useState<{ left: number; top: number } | null>(null)

  useEffect(() => {
    if (!triggerEl) return
    const r = triggerEl!.getBoundingClientRect()
    setPosition({ left: r.right + 6, top: Math.max(r.top - 2, 78) })
  }, [triggerEl])
  const group = sidebarNav.find((g) => g.section === section)
  const parent = group?.items.find((item) => item.label === parentLabel)

  if (!group || !parent || !position) return null

  return (
    <div
      className="fixed z-50 w-64 rounded-xl border border-border/70 bg-background backdrop-blur-2xl shadow-lg shadow-black/8 dark:shadow-black/30 animate-in fade-in slide-in-from-left-1 duration-200 overflow-visible"
      style={position}
    >
      <div className="absolute -left-1.5 top-[18px] size-2 rotate-45 border-l border-t border-border/70 bg-background shadow-[-1px_-1px_3px_-1px_rgba(0,0,0,0.06)]" />
      <div className="relative rounded-xl overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-primary/40 rounded-full" />
      <div className="flex items-center justify-between px-4 py-3 border-b border-border/30 bg-muted/20">
        <div className="flex items-center gap-2.5">
          <div className="flex size-7 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Icon name={parent.icon} className="size-3.5" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-foreground leading-tight">{parentLabel}</h3>
            <p className="text-[10px] text-muted-foreground/50 leading-tight">{section}</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="flex size-6 items-center justify-center rounded-lg text-muted-foreground/40 hover:bg-muted/80 hover:text-foreground transition-all cursor-pointer shrink-0"
        >
          <X className="size-3.5" />
        </button>
      </div>
      <div className="p-2 max-h-[55vh] overflow-y-auto scrollbar-thin">
        {parent.children && parent.children.length > 0 ? (
          <div className="space-y-0.5">
            {parent.children.map((child) => (
              <MegaSubItem key={child.href || child.label} item={child} initialPathname={initialPathname} />
            ))}
          </div>
        ) : parent.href ? (
          <Link
            href={parent.href}
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-200",
              isUrlActive(parent, live)
                ? "bg-primary/10 text-primary font-medium"
                : "text-foreground/70 hover:bg-muted/70 hover:text-foreground"
            )}
          >
            <div className={cn(
              "flex size-8 items-center justify-center rounded-lg transition-all duration-200",
              isUrlActive(parent, live) ? "bg-primary/15 text-primary" : "bg-muted/80 text-foreground/60"
            )}>
              <Icon name={parent.icon} className="size-4 shrink-0" />
            </div>
            <div className="flex-1">
              <span className="text-[13px] font-medium">{parent.label}</span>
            </div>
          </Link>
        ) : null}
      </div>
      </div>
    </div>
  )
}
