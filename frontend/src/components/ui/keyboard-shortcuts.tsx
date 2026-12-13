"use client"

import { useState, useEffect } from "react"
import { Command, Keyboard, Search, Moon, Sun, Languages, Slash } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./dialog"
import { cn } from "@/lib/utils"

interface Shortcut {
  keys: string[]
  label: string
  icon?: React.ReactNode
}

const shortcuts: Shortcut[] = [
  { keys: ["Ctrl", "K"], label: "Open command palette", icon: <Command className="size-3.5" /> },
  { keys: ["?"], label: "Show keyboard shortcuts", icon: <Keyboard className="size-3.5" /> },
  { keys: ["Ctrl", "B"], label: "Toggle sidebar", icon: <Search className="size-3.5" /> },
  { keys: ["Ctrl", "L"], label: "Toggle dark/light mode", icon: <Sun className="size-3.5" /> },
  { keys: ["Ctrl", "Shift", "L"], label: "Toggle language", icon: <Languages className="size-3.5" /> },
  { keys: ["Escape"], label: "Close dialog / cancel" },
  { keys: ["Ctrl", "F"], label: "Search on page" },
]

export function KeyboardShortcuts() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "?" && !e.metaKey && !e.ctrlKey && !e.altKey) {
        const target = e.target as HTMLElement
        if (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable) return
        e.preventDefault()
        setOpen(true)
      }
      if (e.key === "Escape") setOpen(false)
    }
    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [])

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <Keyboard className="size-4 text-muted-foreground" />
            <DialogTitle>Keyboard Shortcuts</DialogTitle>
          </div>
          <DialogDescription>
            Use these shortcuts to navigate faster
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-1">
          {shortcuts.map((s) => (
            <div key={s.label} className="flex items-center justify-between rounded-lg px-3 py-2 hover:bg-muted transition-colors">
              <div className="flex items-center gap-2.5">
                {s.icon && <span className="text-muted-foreground">{s.icon}</span>}
                <span className="text-sm">{s.label}</span>
              </div>
              <div className="flex items-center gap-1">
                {s.keys.map((key, i) => (
                  <span key={i} className="flex items-center gap-0.5">
                    <kbd className="inline-flex items-center justify-center rounded-md border border-border bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground/70 min-w-[22px] h-5">
                      {key === "?" ? <Slash className="size-2.5 rotate-12" /> : key}
                    </kbd>
                    {i < s.keys.length - 1 && <span className="text-muted-foreground/30 text-[10px]">+</span>}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  )
}
