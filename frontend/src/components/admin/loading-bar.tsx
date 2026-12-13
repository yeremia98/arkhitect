"use client"

import { usePathname } from "next/navigation"
import { useEffect, useState, useRef } from "react"
import { cn } from "@/lib/utils"

export default function LoadingBar() {
  const pathname = usePathname()
  const [loading, setLoading] = useState(false)
  const prevRef = useRef(pathname)

  useEffect(() => {
    if (pathname !== prevRef.current) {
      setLoading(true)
      prevRef.current = pathname
      const timer = setTimeout(() => setLoading(false), 500)
      return () => clearTimeout(timer)
    }
  }, [pathname])

  return (
    <div className="fixed inset-x-0 top-0 z-[9999] h-[3px] overflow-hidden">
      <div
        className={cn(
          "h-full transition-all duration-500 ease-out relative overflow-hidden",
          loading
            ? "w-full opacity-100"
            : "w-0 opacity-0"
        )}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary/40 via-primary to-primary/40" />
        <div
          className={cn(
            "absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent",
            loading && "animate-shimmer"
          )}
          style={{ backgroundSize: "200% 100%" }}
        />
      </div>
    </div>
  )
}
