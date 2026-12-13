"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import { Search, Command, File, LayoutDashboard, ShoppingCart, BarChart3, Calendar, Mail, MessageSquare, FileText, User, Settings, type LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { useRouter } from "next/navigation"

interface CommandItem {
  id: string
  label: string
  href: string
  icon: LucideIcon
  category: string
}

const commandItems: CommandItem[] = [
  { id: "dashboard", label: "Dashboard", href: "/admin", icon: LayoutDashboard, category: "Pages" },
  { id: "ui-kit", label: "UI Kit", href: "/admin/ui", icon: File, category: "Pages" },
  { id: "pos", label: "POS Cashier", href: "/admin/pos", icon: ShoppingCart, category: "Pages" },
  { id: "charts", label: "Charts", href: "/admin/charts", icon: BarChart3, category: "Pages" },
  { id: "calendar", label: "Calendar", href: "/admin/calendar", icon: Calendar, category: "Pages" },
  { id: "mail", label: "Mail", href: "/admin/mail", icon: Mail, category: "Apps" },
  { id: "chat", label: "Chat", href: "/admin/chat", icon: MessageSquare, category: "Apps" },
  { id: "invoices", label: "Invoices", href: "/admin/invoices", icon: FileText, category: "Pages" },
  { id: "profile", label: "Profile", href: "/admin/profile", icon: User, category: "Pages" },
  { id: "settings", label: "Settings", href: "/admin/settings", icon: Settings, category: "Pages" },
]

export function CommandPalette() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState("")
  const [selectedIndex, setSelectedIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const router = useRouter()

  const filtered = query
    ? commandItems.filter((item) => item.label.toLowerCase().includes(query.toLowerCase()) || item.category.toLowerCase().includes(query.toLowerCase()))
    : commandItems

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault()
        setOpen((prev) => !prev)
      }
      if (e.key === "Escape") setOpen(false)
    }
    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [])

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50)
      setQuery("")
      setSelectedIndex(0)
    }
  }, [open])

  const navigate = useCallback((href: string) => {
    setOpen(false)
    router.push(href)
  }, [router])

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (!open) return
      if (e.key === "ArrowDown") {
        e.preventDefault()
        setSelectedIndex((prev) => (prev + 1) % filtered.length)
      }
      if (e.key === "ArrowUp") {
        e.preventDefault()
        setSelectedIndex((prev) => (prev - 1 + filtered.length) % filtered.length)
      }
      if (e.key === "Enter" && filtered[selectedIndex]) {
        e.preventDefault()
        navigate(filtered[selectedIndex].href)
      }
    }
    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [open, filtered, selectedIndex, navigate])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[200] flex items-start justify-center pt-[15vh]">
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200" onClick={() => setOpen(false)} />
      <div className="relative w-full max-w-lg animate-in zoom-in-95 fade-in duration-200">
        <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-2xl">
          <div className="flex items-center gap-3 border-b border-border px-4 py-3">
            <Search className="size-4 text-muted-foreground shrink-0" />
            <input
              ref={inputRef}
              type="text"
              placeholder="Search pages..."
              value={query}
              onChange={(e) => { setQuery(e.target.value); setSelectedIndex(0) }}
              className="flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground/60"
            />
            <kbd className="hidden sm:inline-flex items-center gap-0.5 rounded-md border border-border bg-muted px-1.5 py-0.5 text-[10px] text-muted-foreground/60 font-medium">
              <Command className="size-2.5" />K
            </kbd>
          </div>
          <div className="max-h-72 overflow-y-auto p-2">
            {filtered.length === 0 && (
              <p className="py-8 text-center text-xs text-muted-foreground">No results found</p>
            )}
            {filtered.map((item, index) => (
              <button
                key={item.id}
                onClick={() => navigate(item.href)}
                onMouseEnter={() => setSelectedIndex(index)}
                className={cn(
                  "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors",
                  index === selectedIndex ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-muted"
                )}
              >
                <item.icon className={cn("size-4 shrink-0", index === selectedIndex ? "text-primary-foreground" : "text-muted-foreground")} />
                <span className="flex-1">{item.label}</span>
                <span className={cn("text-[10px]", index === selectedIndex ? "text-primary-foreground/60" : "text-muted-foreground")}>{item.category}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
