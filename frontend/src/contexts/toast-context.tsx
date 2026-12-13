"use client"

import { createContext, useContext, useState, useCallback, useEffect, useRef, type ReactNode } from "react"
import { cn } from "@/lib/utils"
import { X, CheckCircle, AlertCircle, AlertTriangle, Info } from "lucide-react"

type ToastType = "success" | "error" | "warning" | "info"
type ToastPosition = "top-right" | "top-center" | "bottom-right"

interface Toast {
  id: string
  type: ToastType
  title: string
  description?: string
  duration?: number
  position?: ToastPosition
}

interface ToastContextType {
  toasts: Toast[]
  toast: (t: Omit<Toast, "id">) => void
  dismiss: (id: string) => void
}

const ToastContext = createContext<ToastContextType | null>(null)

const iconMap = {
  success: CheckCircle,
  error: AlertCircle,
  warning: AlertTriangle,
  info: Info,
}

const configMap: Record<ToastType, { bg: string; iconBg: string; iconColor: string; progress: string }> = {
  success: {
    bg: "bg-gradient-to-r from-emerald-50 to-white dark:from-emerald-950/40 dark:to-gray-900",
    iconBg: "bg-emerald-100 dark:bg-emerald-900/50",
    iconColor: "text-emerald-600 dark:text-emerald-400",
    progress: "bg-emerald-500",
  },
  error: {
    bg: "bg-gradient-to-r from-red-50 to-white dark:from-red-950/40 dark:to-gray-900",
    iconBg: "bg-red-100 dark:bg-red-900/50",
    iconColor: "text-red-600 dark:text-red-400",
    progress: "bg-red-500",
  },
  warning: {
    bg: "bg-gradient-to-r from-amber-50 to-white dark:from-amber-950/40 dark:to-gray-900",
    iconBg: "bg-amber-100 dark:bg-amber-900/50",
    iconColor: "text-amber-600 dark:text-amber-400",
    progress: "bg-amber-500",
  },
  info: {
    bg: "bg-gradient-to-r from-blue-50 to-white dark:from-blue-950/40 dark:to-gray-900",
    iconBg: "bg-blue-100 dark:bg-blue-900/50",
    iconColor: "text-blue-600 dark:text-blue-400",
    progress: "bg-blue-500",
  },
}

const DEFAULT_DURATION = 4000

const positionClasses: Record<ToastPosition, string> = {
  "top-right": "fixed top-4 right-4 z-[100] flex flex-col gap-2.5 max-w-sm w-full pointer-events-none",
  "top-center": "fixed top-4 left-1/2 -translate-x-1/2 z-[100] flex flex-col gap-2.5 max-w-sm w-full pointer-events-none",
  "bottom-right": "fixed bottom-4 right-4 z-[100] flex flex-col gap-2.5 max-w-sm w-full pointer-events-none",
}

function getExitClass(position: ToastPosition): string {
  switch (position) {
    case "top-center": return "opacity-0 -translate-y-4 scale-95"
    default: return "opacity-0 translate-x-8 scale-95"
  }
}

function ToastItem({ t, onDismiss }: { t: Toast; onDismiss: (id: string) => void }) {
  const Icon = iconMap[t.type]
  const cfg = configMap[t.type]
  const duration = t.duration ?? DEFAULT_DURATION
  const position = t.position ?? "bottom-right"
  const [exiting, setExiting] = useState(false)
  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => {
    if (duration >= 999999) return
    timerRef.current = setTimeout(() => {
      setExiting(true)
      setTimeout(() => onDismiss(t.id), 300)
    }, duration)
    return () => clearTimeout(timerRef.current)
  }, [duration, t.id, onDismiss])

  function handleDismiss() {
    clearTimeout(timerRef.current)
    setExiting(true)
    setTimeout(() => onDismiss(t.id), 300)
  }

  return (
    <div
      className={cn(
        "relative flex items-start gap-3.5 rounded-2xl p-4 shadow-xl shadow-black/5 dark:shadow-black/20 ring-1 ring-black/[0.02] dark:ring-white/[0.04] transition-all duration-300",
        cfg.bg,
        exiting ? getExitClass(position) : "opacity-100 translate-x-0 translate-y-0 scale-100"
      )}
    >
      <div className={cn("flex size-9 shrink-0 items-center justify-center rounded-xl", cfg.iconBg)}>
        <Icon className={cn("size-5", cfg.iconColor)} />
      </div>
      <div className="flex-1 min-w-0 py-0.5">
        <p className="text-sm font-semibold text-foreground leading-snug">{t.title}</p>
        {t.description && (
          <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{t.description}</p>
        )}
      </div>
      <button
        onClick={handleDismiss}
        className="shrink-0 flex size-6 items-center justify-center rounded-lg text-muted-foreground/40 hover:text-foreground hover:bg-black/5 dark:hover:bg-white/10 transition-all"
      >
        <X className="size-3.5" />
      </button>
      {duration < 999999 && (
        <span className={cn("absolute bottom-0 left-0 h-[3px] rounded-full animate-shrink", cfg.progress)} style={{ animationDuration: `${duration}ms` }} />
      )}
    </div>
  )
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])

  const toast = useCallback((t: Omit<Toast, "id">) => {
    const id = Math.random().toString(36).slice(2)
    setToasts((prev) => [...prev, { ...t, id, position: t.position ?? "bottom-right" }])
  }, [])

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const grouped = {
    "top-right": toasts.filter((t) => (t.position ?? "bottom-right") === "top-right"),
    "top-center": toasts.filter((t) => (t.position ?? "bottom-right") === "top-center"),
    "bottom-right": toasts.filter((t) => (t.position ?? "bottom-right") === "bottom-right"),
  } as Record<ToastPosition, Toast[]>

  return (
    <ToastContext.Provider value={{ toasts, toast, dismiss }}>
      {children}
      {(Object.keys(positionClasses) as ToastPosition[]).map((pos) =>
        grouped[pos].length > 0 ? (
          <div key={pos} className={positionClasses[pos]}>
            {grouped[pos].map((t) => (
              <div key={t.id} className="pointer-events-auto">
                <ToastItem t={t} onDismiss={dismiss} />
              </div>
            ))}
          </div>
        ) : null
      )}
    </ToastContext.Provider>
  )
}

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error("useToast must be used within ToastProvider")
  return ctx
}
