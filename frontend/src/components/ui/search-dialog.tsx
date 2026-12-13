"use client"

import { useState, useRef, useEffect } from "react"
import { Search, Command, ArrowRight, FileText, Users, Settings, ShoppingCart, LayoutDashboard, MessageSquare, File, UserPlus, Building2, Package, BarChart3 } from "lucide-react"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import Link from "next/link"

const searchPages = [
  { label: "Analytics", href: "/admin", icon: BarChart3, category: "Dashboards" },
  { label: "E-Commerce", href: "/admin/ecommerce", icon: ShoppingCart, category: "Dashboards" },
  { label: "POS Cashier", href: "/admin/pos", icon: ShoppingCart, category: "E-Commerce" },
  { label: "Products", href: "/admin/ecommerce/products", icon: Package, category: "E-Commerce" },
  { label: "UI Kit", href: "/admin/ui", icon: LayoutDashboard, category: "UI Elements" },
  { label: "Form Validation", href: "/admin/ui/forms", icon: FileText, category: "UI Elements" },
  { label: "Data Table", href: "/admin/ui/data-table", icon: BarChart3, category: "UI Elements" },
  { label: "Toast", href: "/admin/ui/toast", icon: MessageSquare, category: "UI Elements" },
  { label: "Confirm Dialog", href: "/admin/ui/confirm", icon: FileText, category: "UI Elements" },
  { label: "Command Palette", href: "/admin/ui/command", icon: Command, category: "UI Elements" },
  { label: "Empty State", href: "/admin/ui/empty", icon: File, category: "UI Elements" },
  { label: "User Management", href: "/admin/users", icon: Users, category: "Pages" },
  { label: "Settings", href: "/admin/settings", icon: Settings, category: "Pages" },
  { label: "Invoices", href: "/admin/invoices/list", icon: FileText, category: "Apps" },
  { label: "Invoice Detail", href: "/admin/invoices/detail", icon: FileText, category: "Apps" },
  { label: "Create Invoice", href: "/admin/invoices/create", icon: FileText, category: "Apps" },
  { label: "Tasks", href: "/admin/tasks/list", icon: FileText, category: "Apps" },
  { label: "Kanban", href: "/admin/kanban", icon: FileText, category: "Apps" },
  { label: "Team / Staff", href: "/admin/team", icon: Users, category: "Pages" },
  { label: "Profile", href: "/admin/profile", icon: UserPlus, category: "Apps" },
  { label: "Mail / Inbox", href: "/admin/mail", icon: MessageSquare, category: "Apps" },
  { label: "Chat", href: "/admin/chat", icon: MessageSquare, category: "Apps" },
  { label: "CRM", href: "/admin/crm", icon: Users, category: "Dashboards" },
  { label: "Pricing", href: "/admin/pricing", icon: Building2, category: "Pages" },
  { label: "FAQ", href: "/admin/faq", icon: FileText, category: "Pages" },
  { label: "File Manager", href: "/admin/file-manager", icon: Package, category: "Apps" },
  { label: "Support Tickets", href: "/admin/tickets", icon: MessageSquare, category: "Apps" },
  { label: "File Upload", href: "/admin/ui/file-upload", icon: FileText, category: "UI Elements" },
  { label: "Date Picker", href: "/admin/ui/date-picker", icon: FileText, category: "UI Elements" },
  { label: "Rich Text Editor", href: "/admin/ui/rich-text", icon: FileText, category: "UI Elements" },
  { label: "Color Picker", href: "/admin/ui/color-picker", icon: FileText, category: "UI Elements" },
]

export function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("")
  const inputRef = useRef<HTMLInputElement>(null)
  const [selected, setSelected] = useState(0)

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50)
      setQuery("")
      setSelected(0)
    }
  }, [open])

  const filtered = query
    ? searchPages.filter(
        (p) => p.label.toLowerCase().includes(query.toLowerCase()) || p.category.toLowerCase().includes(query.toLowerCase())
      )
    : searchPages.slice(0, 6)

  useEffect(() => {
    setSelected(0)
  }, [query])

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") { e.preventDefault(); setSelected((s) => Math.min(s + 1, filtered.length - 1)) }
    if (e.key === "ArrowUp") { e.preventDefault(); setSelected((s) => Math.max(s - 1, 0)) }
    if (e.key === "Enter" && filtered[selected]) {
      window.location.href = filtered[selected].href
      onClose()
    }
  }

  if (!open) return null

  return (
    <>
      <div className="fixed inset-0 z-50 bg-black/20 backdrop-blur-sm" onClick={onClose} />
      <div className="fixed left-1/2 top-[15%] z-50 w-full max-w-lg -translate-x-1/2 animate-in fade-in zoom-in-95 duration-200">
        <div className="overflow-hidden rounded-2xl border border-border/60 bg-popover shadow-2xl backdrop-blur-xl">
          <div className="flex items-center border-b border-border/60 px-4">
            <Search className="size-4 text-muted-foreground shrink-0" />
            <Input
              ref={inputRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Search pages..."
              className="border-0 bg-transparent px-3 py-4 text-sm shadow-none focus-visible:ring-0"
            />
            <kbd className="flex items-center gap-0.5 rounded-md border border-border bg-muted/50 px-1.5 py-0.5 text-[10px] text-muted-foreground/50 font-medium shrink-0">
              <Command className="size-2.5" />K
            </kbd>
          </div>

          <div className="max-h-72 overflow-y-auto p-2">
            {filtered.length === 0 ? (
              <div className="py-8 text-center">
                <Search className="mx-auto size-6 text-muted-foreground/30 mb-2" />
                <p className="text-xs text-muted-foreground">No results for &quot;{query}&quot;</p>
              </div>
            ) : (
              <div className="space-y-0.5">
                {filtered.map((page, i) => {
                  const Icon = page.icon
                  return (
                    <Link
                      key={page.href}
                      href={page.href}
                      onClick={onClose}
                      className={cn(
                        "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-all",
                        i === selected ? "bg-primary/10 text-primary" : "text-foreground hover:bg-muted"
                      )}
                    >
                      <div className={cn(
                        "flex size-8 items-center justify-center rounded-lg",
                        i === selected ? "bg-primary/15 text-primary" : "bg-muted text-muted-foreground"
                      )}>
                        <Icon className="size-3.5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-sm font-medium truncate block">{page.label}</span>
                        <span className="text-[10px] text-muted-foreground/60">{page.category}</span>
                      </div>
                      <ArrowRight className={cn("size-3.5", i === selected ? "text-primary" : "text-muted-foreground/30")} />
                    </Link>
                  )
                })}
              </div>
            )}
          </div>

          <div className="border-t border-border/60 px-4 py-2">
            <div className="flex items-center gap-4 text-[10px] text-muted-foreground/50">
              <span><kbd className="rounded border border-border bg-muted/50 px-1 py-0.5 font-mono">↑↓</kbd> Navigate</span>
              <span><kbd className="rounded border border-border bg-muted/50 px-1 py-0.5 font-mono">↵</kbd> Open</span>
              <span><kbd className="rounded border border-border bg-muted/50 px-1 py-0.5 font-mono">Esc</kbd> Close</span>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
