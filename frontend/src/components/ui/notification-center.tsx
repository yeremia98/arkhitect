"use client"

import { useState } from "react"
import { Bell, CheckCheck, X, Info, AlertTriangle, CheckCircle2, AlertCircle, MoreHorizontal } from "lucide-react"
import { cn } from "@/lib/utils"

const initialNotifs = [
  { id: 1, title: "New user registered", desc: "Sarah Johnson created an account", time: "2 min ago", type: "info" as const, read: false },
  { id: 2, title: "Invoice #1234 paid", desc: "Payment of $4,500 received", time: "15 min ago", type: "success" as const, read: false },
  { id: 3, title: "Order shipped", desc: "Order #ORD-8921 has been shipped", time: "1 hour ago", type: "info" as const, read: false },
  { id: 4, title: "Server alert: CPU 85%", desc: "Production server CPU usage is high", time: "3 hours ago", type: "warning" as const, read: false },
  { id: 5, title: "Payment failed", desc: "Transaction #TXN-442 failed", time: "5 hours ago", type: "error" as const, read: true },
  { id: 6, title: "Backup completed", desc: "Daily backup completed successfully", time: "8 hours ago", type: "success" as const, read: true },
]

const typeStyles = {
  info: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-800/30",
  success: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800/30",
  warning: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-800/30",
  error: "bg-red-500/10 text-red-600 dark:text-red-400 border-red-200 dark:border-red-800/30",
}

const typeIcons = {
  info: Info,
  success: CheckCircle2,
  warning: AlertTriangle,
  error: AlertCircle,
}

export function NotificationCenter({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [notifs, setNotifs] = useState(initialNotifs)

  const unread = notifs.filter((n) => !n.read).length

  function markAllRead() {
    setNotifs((prev) => prev.map((n) => ({ ...n, read: true })))
  }

  function markRead(id: number) {
    setNotifs((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))
  }

  if (!open) return null

  return (
    <>
      <div className="fixed inset-0 z-40" onClick={onClose} />
      <div className="absolute right-0 top-full z-50 mt-2 w-96 origin-top-right animate-in slide-in-from-top-2 fade-in duration-200 rounded-2xl border border-border/60 bg-popover shadow-2xl backdrop-blur-xl">
        <div className="flex items-center justify-between border-b border-border/60 px-4 py-3">
          <div className="flex items-center gap-2">
            <Bell className="size-4 text-primary" />
            <span className="text-sm font-semibold">Notifications</span>
            {unread > 0 && (
              <span className="rounded-full bg-primary/10 px-1.5 py-0.5 text-[10px] font-medium text-primary">{unread} new</span>
            )}
          </div>
          <button onClick={markAllRead} className="flex items-center gap-1 text-[11px] text-muted-foreground hover:text-foreground transition-colors">
            <CheckCheck className="size-3" />
            Mark all read
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto scrollbar-thin">
          {notifs.length === 0 ? (
            <div className="flex flex-col items-center py-8 text-center">
              <Bell className="size-8 text-muted-foreground/30 mb-2" />
              <p className="text-xs text-muted-foreground">No notifications</p>
            </div>
          ) : (
            <div className="space-y-0.5 p-1.5">
              {notifs.map((n) => {
                const Icon = typeIcons[n.type]
                return (
                  <button
                    key={n.id}
                    onClick={() => markRead(n.id)}
                    className={cn(
                      "flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-all",
                      !n.read ? "bg-muted/50" : "hover:bg-muted/30"
                    )}
                  >
                    <div className={cn("flex size-8 shrink-0 items-center justify-center rounded-lg border", typeStyles[n.type])}>
                      <Icon className="size-3.5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className={cn("text-xs font-medium truncate", !n.read && "text-foreground")}>{n.title}</span>
                        {!n.read && <span className="size-1.5 shrink-0 rounded-full bg-primary" />}
                      </div>
                      <p className="text-[11px] text-muted-foreground truncate">{n.desc}</p>
                      <p className="text-[10px] text-muted-foreground/50 mt-0.5">{n.time}</p>
                    </div>
                    <span className="shrink-0 rounded-lg p-1 text-muted-foreground/40 hover:text-foreground hover:bg-muted transition-colors cursor-pointer"
                      onClick={(e) => { e.stopPropagation(); console.log("more", n.id) }}>
                      <MoreHorizontal className="size-3" />
                    </span>
                  </button>
                )
              })}
            </div>
          )}
        </div>

        <div className="border-t border-border/60 px-4 py-2.5">
          <button className="w-full text-center text-[11px] font-medium text-primary hover:text-primary/80 transition-colors">
            View all notifications
          </button>
        </div>
      </div>
    </>
  )
}
