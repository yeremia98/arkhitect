"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { cn } from "@/lib/utils"
import { sidebarNav, isUrlActive } from "@/lib/sidebar-nav"
import type { NavItem, NavSubItem } from "@/lib/sidebar-nav"
import { ChevronDown } from "lucide-react"
import * as LucideIcons from "lucide-react"

function Icon({ name, className }: { name: string; className?: string }) {
  const icons = LucideIcons as unknown as Record<string, React.ElementType>
  const C = icons[name]
  return C ? <C className={className} /> : null
}

function SubNavItem({ item, initialPathname, depth = 0 }: { item: NavSubItem; initialPathname: string; depth?: number }) {
  const pathname = usePathname()
  const live = pathname.replace(/\/$/, "")
  const [open, setOpen] = useState(() => {
    if (!item.children) return false
    return item.children.some((child) => isUrlActive(child, initialPathname))
  })
  const active = live === item.href
  const indent = depth + 1
  // Level 2 (depth=0) → bg-primary/10, Level 3 (depth=1) → bg-primary/15, Level 4 (depth=2+) → bg-primary/20
  const itemActiveClass = active
    ? depth === 0 ? "sidebar-active-l2"
      : depth === 1 ? "sidebar-active-l3"
      : "sidebar-active-l4"
    : "text-sidebar-foreground hover:sidebar-hover-bg hover:sidebar-hover-text"

  if (item.children && item.children.length > 0) {
    return (
      <div>
        <button
          onClick={() => setOpen(!open)}
          className={cn(
            "flex w-full items-center gap-2.5 rounded-lg text-sm transition-all duration-200 group cursor-pointer pr-3 py-1.5",
            itemActiveClass
          )}
          style={{ paddingLeft: `${12 + indent * 16}px` }}>
          <span className={cn(
            "h-1.5 w-1.5 shrink-0 rounded-full transition-all duration-200",
            active ? "bg-primary scale-125" : "bg-sidebar-foreground/20"
          )} />
          <span className="flex-1 text-left truncate">{item.label}</span>
          {item.badge && (
            <span className="ml-auto text-[10px] font-medium text-primary bg-primary/10 px-1.5 py-0.5 rounded">{item.badge}</span>
          )}
          <ChevronDown className={cn("h-4 w-4 shrink-0 text-sidebar-foreground/30 transition-transform duration-200", open && "rotate-180")} />
        </button>
        <div className={cn("grid transition-all duration-200", open ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
          <div className="overflow-hidden">
            <div className="space-y-0.5 pt-0.5">
              {item.children.map((child) => (
                <SubNavItem key={child.href || child.label} item={child} initialPathname={initialPathname} depth={depth + 1} />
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
        "flex items-center gap-2.5 rounded-lg text-sm transition-all duration-200 group pr-3 py-1.5",
        itemActiveClass
      )}
      style={{ paddingLeft: `${12 + indent * 16}px` }}>
      <span className={cn(
        "h-1.5 w-1.5 shrink-0 rounded-full transition-all duration-200",
        active ? "bg-primary scale-125" : "bg-sidebar-foreground/20"
      )} />
      <span className="flex-1 truncate">{item.label}</span>
      {item.badge && (
        <span className="ml-auto text-[10px] font-medium text-primary bg-primary/10 px-1.5 py-0.5 rounded">{item.badge}</span>
      )}
    </Link>
  )
}

function AccordionItem({ item, initialPathname }: { item: NavItem; initialPathname: string }) {
  const pathname = usePathname()
  const live = pathname.replace(/\/$/, "")
  const [open, setOpen] = useState(() => isUrlActive(item, initialPathname))
  const isActive = isUrlActive(item, live)

  return (
    <div>
      <button
        onClick={() => setOpen(!open)}
        className={cn(
          "group relative flex w-full items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all duration-200 cursor-pointer",
          isActive ? "sidebar-active-l1" : "text-sidebar-foreground hover:sidebar-hover-bg hover:sidebar-hover-text"
        )}
      >
        <div className={cn(
          "flex h-7 w-7 items-center justify-center rounded-lg transition-all duration-200",
          isActive
            ? "bg-primary/10 text-primary"
            : "bg-sidebar-accent text-sidebar-foreground/70 group-hover:bg-primary/10 group-hover:text-primary"
        )}>
          <Icon name={item.icon} className="h-[16px] w-[16px] shrink-0" />
        </div>
        <span className="flex-1 text-left truncate text-sm font-medium">{item.label}</span>
        {item.badge && (
          <span className="ml-auto text-[10px] bg-primary/10 text-primary px-1.5 py-0.5 rounded font-semibold">{item.badge}</span>
        )}
        <ChevronDown className={cn(
          "h-4 w-4 shrink-0 transition-transform duration-200 text-sidebar-foreground/30",
          open && "rotate-180"
        )} />
        {isActive && (
          <span className="absolute left-0 top-1/2 -translate-y-1/2 h-4 w-[2.5px] rounded-r-full bg-primary" />
        )}
      </button>
      <div className={cn("grid transition-all duration-300 ease-in-out", open ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
        <div className="overflow-hidden">
          <div className="ml-8 border-l border-sidebar-border pl-3 pt-1 pb-1 space-y-0.5">
            {item.children?.map((child: NavSubItem) => (
              <SubNavItem key={child.href || child.label} item={child} initialPathname={initialPathname} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function NavLink({ item }: { item: NavItem }) {
  const pathname = usePathname()
  const live = pathname.replace(/\/$/, "")
  if (!item.href) return null
  const active = live === item.href
  return (
    <Link
      href={item.href}
      className={cn(
        "group relative flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all duration-200",
        active ? "sidebar-active-l1" : "text-sidebar-foreground hover:sidebar-hover-bg hover:sidebar-hover-text"
      )}
    >
      <div className={cn(
        "flex h-7 w-7 items-center justify-center rounded-lg transition-all duration-200",
        active
          ? "bg-primary/10 text-primary"
          : "bg-sidebar-accent text-sidebar-foreground/70 group-hover:bg-primary/10 group-hover:text-primary"
      )}>
        <Icon name={item.icon} className="h-[16px] w-[16px] shrink-0" />
      </div>
      <span className="flex-1 truncate text-sm font-medium">{item.label}</span>
      {item.badge && (
        <span className="ml-auto text-[10px] bg-primary/10 text-primary px-1.5 py-0.5 rounded font-semibold">{item.badge}</span>
      )}
      {active && (
        <span className="absolute left-0 top-1/2 -translate-y-1/2 h-4 w-[2.5px] rounded-r-full bg-primary" />
      )}
    </Link>
  )
}

export default function CorporateAdminNav() {
  const pathname = usePathname()
  const [initialPathname] = useState(() => {
    if (typeof window !== "undefined") {
      return window.location.pathname.replace(/\/$/, "")
    }
    return pathname.replace(/\/$/, "")
  })

  return (
    <nav className="flex flex-col gap-4 px-3 py-5 font-sans">
      {sidebarNav.map((group) => (
        <div key={group.section} className="animate-slide-in">
          <div className="space-y-0.5">
            {group.items.map((item) =>
              item.children && item.children.length > 0 ? (
                <AccordionItem key={item.label} item={item} initialPathname={initialPathname} />
              ) : (
                <NavLink key={item.label} item={item} />
              )
            )}
          </div>
        </div>
      ))}
      {sidebarNav.length === 0 && (
        <p className="px-3 text-sm text-sidebar-foreground/60">No menu items</p>
      )}
    </nav>
  )
}
