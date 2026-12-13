"use client"

import { usePathname } from "next/navigation"
import { useEffect, useRef, useState, createContext, useContext, type ReactNode } from "react"
import { cn } from "@/lib/utils"

interface RouteLoadingContextType {
  loading: boolean
}

const RouteLoadingContext = createContext<RouteLoadingContextType>({ loading: false })

export function RouteLoadingProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const [loading, setLoading] = useState(false)
  const prevPath = useRef(pathname)
  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => {
    if (prevPath.current !== pathname) {
      setLoading(false)
      prevPath.current = pathname
    }
  }, [pathname])

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      const target = (e.target as HTMLElement).closest("a")
      if (!target || !target.href) return
      if (target.hostname !== location.hostname) return
      if (target.target === "_blank") return
      if (target.href.startsWith(location.origin + "/admin")) {
        clearTimeout(timerRef.current)
        setLoading(true)
      }
    }

    document.addEventListener("click", handleClick)
    return () => document.removeEventListener("click", handleClick)
  }, [])

  return (
    <RouteLoadingContext.Provider value={{ loading }}>
      {children}
    </RouteLoadingContext.Provider>
  )
}

export function useRouteLoading() {
  return useContext(RouteLoadingContext)
}
