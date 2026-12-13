"use client"

import { createContext, useContext, useState, useCallback, type ReactNode } from "react"
import { AlertTriangle, CheckCircle, Info, AlertOctagon, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { Dialog, DialogContent, DialogTitle, DialogDescription, DialogFooter } from "./dialog"
import { Button } from "./button"

type ConfirmVariant = "danger" | "warning" | "info" | "success"

interface ConfirmOptions {
  title: string
  description?: string
  confirmLabel?: string
  cancelLabel?: string
  variant?: ConfirmVariant
  onConfirm?: () => void | Promise<void>
}

interface ConfirmContextType {
  confirm: (options: ConfirmOptions) => Promise<boolean>
}

const ConfirmContext = createContext<ConfirmContextType | null>(null)

const variantConfig: Record<ConfirmVariant, { icon: typeof AlertTriangle; ring: string; gradient: string; iconColor: string; glow: string; btnClass: string }> = {
  danger: {
    icon: AlertOctagon,
    ring: "ring-red-500/20",
    gradient: "from-red-500/10 via-red-500/5 to-transparent",
    iconColor: "text-red-600 dark:text-red-400",
    glow: "bg-red-500/20",
    btnClass: "bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-600/25 hover:shadow-red-600/40",
  },
  warning: {
    icon: AlertTriangle,
    ring: "ring-amber-500/20",
    gradient: "from-amber-500/10 via-amber-500/5 to-transparent",
    iconColor: "text-amber-600 dark:text-amber-400",
    glow: "bg-amber-500/20",
    btnClass: "bg-amber-600 hover:bg-amber-700 text-white shadow-lg shadow-amber-600/25 hover:shadow-amber-600/40",
  },
  info: {
    icon: Info,
    ring: "ring-blue-500/20",
    gradient: "from-blue-500/10 via-blue-500/5 to-transparent",
    iconColor: "text-blue-600 dark:text-blue-400",
    glow: "bg-blue-500/20",
    btnClass: "bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/25 hover:shadow-blue-600/40",
  },
  success: {
    icon: CheckCircle,
    ring: "ring-emerald-500/20",
    gradient: "from-emerald-500/10 via-emerald-500/5 to-transparent",
    iconColor: "text-emerald-600 dark:text-emerald-400",
    glow: "bg-emerald-500/20",
    btnClass: "bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-600/25 hover:shadow-emerald-600/40",
  },
}

function ProgressDots() {
  return (
    <div className="flex items-center gap-1">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="size-1.5 rounded-full bg-current animate-bounce"
          style={{ animationDelay: `${i * 150}ms`, animationDuration: "600ms" }}
        />
      ))}
    </div>
  )
}

export function ConfirmProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<{
    open: boolean
    options: ConfirmOptions
    resolve: (value: boolean) => void
  } | null>(null)
  const [loading, setLoading] = useState(false)

  const confirm = useCallback((options: ConfirmOptions): Promise<boolean> => {
    return new Promise((resolve) => {
      setState({ open: true, options, resolve })
      setLoading(false)
    })
  }, [])

  const handleConfirm = useCallback(async () => {
    const s = state
    if (!s) return
    setLoading(true)
    try {
      await s.options.onConfirm?.()
      s.resolve(true)
      setState(null)
    } finally {
      setLoading(false)
    }
  }, [state])

  const handleCancel = useCallback(() => {
    if (!state) return
    state.resolve(false)
    setState(null)
    setLoading(false)
  }, [state])

  const variant = state?.options.variant ?? "danger"
  const config = variantConfig[variant]
  const Icon = config.icon

  return (
    <ConfirmContext.Provider value={{ confirm }}>
      {children}
      <Dialog open={!!state} onOpenChange={(open) => { if (!open && !loading) handleCancel() }}>
        <DialogContent
          showCloseButton={false}
          className="sm:max-w-sm p-0 gap-0 overflow-hidden bg-transparent border-none shadow-none ring-0"
        >
          <div className="relative rounded-2xl border border-border/50 bg-card shadow-2xl overflow-hidden">
            <div className={cn("absolute inset-0 bg-gradient-to-b opacity-60", config.gradient)} />

            <div className="relative px-7 pt-9 pb-5 text-center">
              <div className="relative mb-5 inline-flex">
                <div className={cn("absolute -inset-3 rounded-full opacity-30 blur-2xl animate-pulse", config.glow)} />
                <div className={cn("relative flex size-16 items-center justify-center rounded-2xl border-2 border-border/50 bg-background shadow-xl ring-4", config.ring)}>
                  <Icon className={cn("size-8", config.iconColor)} />
                </div>
              </div>

              <DialogTitle className="text-lg font-semibold tracking-tight">
                {loading ? "Processing..." : state?.options.title}
              </DialogTitle>
              {state?.options.description && !loading && (
                <DialogDescription className="mt-2 text-sm leading-relaxed text-muted-foreground/80 max-w-[260px] mx-auto">
                  {state.options.description}
                </DialogDescription>
              )}
              {loading && (
                <div className="mt-3 flex justify-center">
                  <ProgressDots />
                </div>
              )}
            </div>

            <DialogFooter className="relative flex-row justify-center gap-2.5 px-7 py-4 mx-0 mb-0 bg-muted/30 border-t border-border/50">
              <Button
                variant="outline"
                onClick={handleCancel}
                disabled={loading}
                className="flex-1 h-9 text-xs font-medium"
              >
                {state?.options.cancelLabel || "Cancel"}
              </Button>
              <button
                onClick={handleConfirm}
                disabled={loading}
                className={cn(
                  "flex-1 inline-flex items-center justify-center h-9 rounded-lg text-xs font-medium transition-all duration-200 outline-none disabled:opacity-50 disabled:pointer-events-none",
                  config.btnClass,
                  loading && "scale-95 opacity-80"
                )}
              >
                {loading ? (
                  <span className="size-3.5 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                ) : (
                  state?.options.confirmLabel || "Confirm"
                )}
              </button>
            </DialogFooter>

            <button
              onClick={handleCancel}
              disabled={loading}
              className="absolute right-3 top-3 flex size-6 items-center justify-center rounded-lg text-muted-foreground/30 hover:text-muted-foreground hover:bg-black/5 dark:hover:bg-white/10 transition-all"
            >
              <X className="size-3.5" />
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </ConfirmContext.Provider>
  )
}

export function useConfirm() {
  const ctx = useContext(ConfirmContext)
  if (!ctx) throw new Error("useConfirm must be used within ConfirmProvider")
  return ctx
}
