"use client"

import { useState, useEffect } from "react"
import { ArrowUp } from "lucide-react"
import { cn } from "@/lib/utils"

export function ScrollToTop() {
  const [visible, setVisible] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let mainEl = document.querySelector("main")

    function handleScroll() {
      const el = mainEl || window
      const scrollTop = el === window ? window.scrollY : (el as HTMLElement).scrollTop
      const scrollHeight = el === window
        ? document.documentElement.scrollHeight - window.innerHeight
        : (el as HTMLElement).scrollHeight - (el as HTMLElement).clientHeight
      setVisible(scrollTop > 200)
      setProgress(scrollHeight > 0 ? Math.min((scrollTop / scrollHeight) * 100, 100) : 0)
    }

    if (mainEl) {
      mainEl.addEventListener("scroll", handleScroll, { passive: true })
      return () => mainEl?.removeEventListener("scroll", handleScroll)
    }

    const observer = new MutationObserver(() => {
      mainEl = document.querySelector("main")
      if (mainEl) {
        mainEl.addEventListener("scroll", handleScroll, { passive: true })
        observer.disconnect()
      }
    })
    observer.observe(document.body, { childList: true, subtree: true })

    return () => {
      observer.disconnect()
      mainEl?.removeEventListener("scroll", handleScroll)
    }
  }, [])

  function scrollToTop() {
    const main = document.querySelector("main")
    if (main) {
      main.scrollTo({ top: 0, behavior: "smooth" })
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
  }

  const circumference = 2 * Math.PI * 14
  const offset = circumference - (progress / 100) * circumference

  return (
    <button
      onClick={scrollToTop}
      className={cn(
        "fixed right-4 bottom-4 z-40 flex items-center justify-center transition-all duration-300",
        visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0 pointer-events-none"
      )}
      title="Scroll to top"
    >
      <svg className="absolute size-9 -rotate-90" viewBox="0 0 32 32">
        <circle cx="16" cy="16" r="14" fill="none" stroke="hsl(var(--border))" strokeWidth="2.5" />
        <circle
          cx="16" cy="16" r="14" fill="none"
          stroke="hsl(var(--primary))" strokeWidth="2.5" strokeLinecap="round"
          strokeDasharray={circumference} strokeDashoffset={offset}
          className="transition-all duration-300"
        />
      </svg>
      <div className="flex size-8 items-center justify-center rounded-full bg-background shadow-lg border border-border hover:bg-muted transition-colors">
        <ArrowUp className="size-3.5 text-muted-foreground" />
      </div>
    </button>
  )
}
