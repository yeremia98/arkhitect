"use client"

import { useState, useRef, useEffect } from "react"
import { Pipette } from "lucide-react"
import { cn } from "@/lib/utils"

const presets = [
  "#ef4444", "#f97316", "#f59e0b", "#10b981", "#06b6d4", "#3b82f6", "#6366f1", "#8b5cf6", "#ec4899",
  "#dc2626", "#ea580c", "#d97706", "#059669", "#0891b2", "#2563eb", "#4f46e5", "#7c3aed", "#db2777",
  "#991b1b", "#9a3412", "#92400e", "#065f46", "#155e75", "#1e40af", "#3730a3", "#5b21b6", "#831843",
]

interface ColorPickerProps {
  value?: string
  onChange?: (color: string) => void
  className?: string
}

export function ColorPicker({ value = "#3b82f6", onChange, className }: ColorPickerProps) {
  const [open, setOpen] = useState(false)
  const [custom, setCustom] = useState(value)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener("mousedown", handleClick)
    return () => document.removeEventListener("mousedown", handleClick)
  }, [])

  return (
    <div ref={ref} className={cn("relative", className)}>
      <button
        onClick={() => setOpen(!open)}
        className="flex h-9 items-center gap-2 rounded-lg border border-border bg-background px-3 text-sm transition-all hover:bg-muted"
      >
        <span className="size-4 rounded-md border border-border/50" style={{ backgroundColor: value }} />
        <span className="text-muted-foreground font-mono text-xs">{value}</span>
        <Pipette className="size-3.5 text-muted-foreground ml-auto" />
      </button>

      {open && (
        <div className="absolute top-full left-0 z-50 mt-1.5 w-64 rounded-2xl border border-border bg-popover p-3 shadow-xl animate-in fade-in slide-in-from-top-1 duration-200">
          <div className="grid grid-cols-9 gap-1.5">
            {presets.map((c) => (
              <button
                key={c}
                onClick={() => { setCustom(c); onChange?.(c) }}
                className={cn(
                  "size-6 rounded-lg border transition-all hover:scale-110",
                  value === c ? "ring-2 ring-primary ring-offset-2 ring-offset-popover scale-110" : "border-border/50"
                )}
                style={{ backgroundColor: c }}
              />
            ))}
          </div>
          <div className="mt-3 flex items-center gap-2 border-t border-border pt-3">
            <input
              type="color"
              value={custom}
              onChange={(e) => { setCustom(e.target.value); onChange?.(e.target.value) }}
              className="size-8 cursor-pointer rounded-lg border border-border bg-transparent [&::-webkit-color-swatch-wrapper]:p-0 [&::-webkit-color-swatch]:rounded-md [&::-webkit-color-swatch]:border-none"
            />
            <input
              type="text"
              value={custom}
              onChange={(e) => { setCustom(e.target.value); onChange?.(e.target.value) }}
              className="flex-1 rounded-lg border border-border bg-transparent px-2 py-1 text-xs font-mono text-foreground outline-none focus:border-primary/50"
            />
          </div>
        </div>
      )}
    </div>
  )
}
