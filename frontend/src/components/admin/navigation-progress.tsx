"use client"

import { cn } from "@/lib/utils"
import { useRouteLoading } from "@/contexts/route-loading-context"

export default function NavigationProgress() {
  const { loading } = useRouteLoading()

  return (
    <div
      className={cn(
        "fixed top-0 left-0 z-[9999] h-[3px] bg-primary transition-all duration-500 ease-out",
        loading ? "w-full opacity-100" : "w-0 opacity-0"
      )}
      style={{ boxShadow: "0 0 8px hsl(var(--primary) / 0.5)" }}
    >
      <div className="absolute inset-0 animate-progress-shimmer bg-gradient-to-r from-transparent via-white/30 to-transparent" />
    </div>
  )
}
