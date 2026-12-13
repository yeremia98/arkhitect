"use client"

import { usePathname } from "next/navigation"
import Link from "next/link"
import { ChevronRight, Home } from "lucide-react"
import { cn } from "@/lib/utils"

const labelMap: Record<string, string> = {
  "admin": "Dashboard",
  "ui": "UI Kit",
  "pos": "POS",
  "forms": "Forms",
  "tables": "Tables",
  "charts": "Charts",
  "calendar": "Calendar",
  "mail": "Mail",
  "chat": "Chat",
  "invoices": "Invoices",
  "profile": "Profile",
  "settings": "Settings",
  "kanban": "Kanban",
  "file-manager": "File Manager",
  "team": "Team",
  "tasks": "Tasks",
  "pricing": "Pricing",
  "faq": "FAQ",
  "terms": "Terms & Conditions",
  "coming-soon": "Coming Soon",
  "maintenance": "Maintenance",
  "blank": "Blank Page",
  "data-table": "Data Table",
  "toast": "Toast",
  "command": "Command Palette",
  "error-404": "404 Error",
  "error-500": "500 Error",
  "error-503": "503 Error",
  "layouts": "Layouts",
  "auth": "Authentication",
}

export function Breadcrumbs({ className }: { className?: string }) {
  const pathname = usePathname()
  const segments = pathname.split("/").filter(Boolean)

  if (segments.length <= 1) return null

  return (
    <nav className={cn("flex items-center gap-1.5 text-xs text-muted-foreground", className)}>
      <Link href="/admin" className="hover:text-foreground transition-colors">
        <Home className="size-3.5" />
      </Link>
      {segments.slice(1).map((segment, index) => {
        const href = "/" + segments.slice(0, index + 2).join("/")
        const label = labelMap[segment] || segment.charAt(0).toUpperCase() + segment.slice(1).replace(/-/g, " ")
        const isLast = index === segments.length - 2

        return (
          <span key={segment} className="flex items-center gap-1.5">
            <ChevronRight className="size-3 text-muted-foreground/40" />
            {isLast ? (
              <span className="text-foreground font-medium">{label}</span>
            ) : (
              <Link href={href} className="hover:text-foreground transition-colors">{label}</Link>
            )}
          </span>
        )
      })}
    </nav>
  )
}
