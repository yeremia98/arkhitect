"use client"

import { useState, useEffect } from "react"
import { Settings, X, Moon, Sun, PanelLeft, RotateCcw } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "./button"
import { useTheme } from "@/hooks/use-theme"
import { useSidebarMode, type SidebarMode } from "@/contexts/sidebar-context"

function hexToHsl(hex: string): string {
  let r = 0, g = 0, b = 0
  if (hex.length === 4) {
    r = parseInt(hex[1] + hex[1], 16)
    g = parseInt(hex[2] + hex[2], 16)
    b = parseInt(hex[3] + hex[3], 16)
  } else if (hex.length === 7) {
    r = parseInt(hex[1] + hex[2], 16)
    g = parseInt(hex[3] + hex[4], 16)
    b = parseInt(hex[5] + hex[6], 16)
  }
  r /= 255; g /= 255; b /= 255
  const max = Math.max(r, g, b), min = Math.min(r, g, b)
  let h = 0, s = 0, l = (max + min) / 2
  if (max !== min) {
    const d = max - min
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break
      case g: h = ((b - r) / d + 2) / 6; break
      case b: h = ((r - g) / d + 4) / 6; break
    }
  }
  return `${Math.round(h * 360)} ${Math.round(s * 100)}% ${Math.round(l * 100)}%`
}

const DEFAULT_COLOR = "#3758f9"
const DEFAULT_MODE: SidebarMode = "corporate-administration"

const sidebarOptions: { value: SidebarMode; label: string }[] = [
  { value: "corporate-administration", label: "Corporate Admin" },
  { value: "advanced-data-grid", label: "Advanced Data Grid" },
  { value: "production-control-centre", label: "Production Control" },
]

const colorSchemes = [
  { name: "Blue", primary: "#3758f9" },
  { name: "Purple", primary: "#7c3aed" },
  { name: "Green", primary: "#10b981" },
  { name: "Red", primary: "#ef4444" },
  { name: "Orange", primary: "#f97316" },
  { name: "Pink", primary: "#ec4899" },
]

function applyPrimaryColor(hex: string) {
  const hsl = hexToHsl(hex)
  document.documentElement.style.setProperty("--primary", hsl)
  document.documentElement.style.setProperty("--color-primary", hex)
  localStorage.setItem("theme-primary", hex)
}

function resetPrimaryColor() {
  const hsl = hexToHsl(DEFAULT_COLOR)
  document.documentElement.style.setProperty("--primary", hsl)
  document.documentElement.style.setProperty("--color-primary", DEFAULT_COLOR)
  localStorage.removeItem("theme-primary")
}

export function ThemeCustomizer() {
  const [open, setOpen] = useState(false)
  const { theme, toggleTheme, mounted } = useTheme()
  const { mode, setMode, collapsed, toggleCollapsed } = useSidebarMode()
  const [primaryColor, setPrimaryColor] = useState(DEFAULT_COLOR)

  useEffect(() => {
    const saved = localStorage.getItem("theme-primary")
    if (saved) {
      setPrimaryColor(saved)
      applyPrimaryColor(saved)
    }
  }, [])

  useEffect(() => {
    applyPrimaryColor(primaryColor)
  }, [primaryColor])

  function handleReset() {
    setPrimaryColor(DEFAULT_COLOR)
    resetPrimaryColor()
    if (mode !== DEFAULT_MODE) setMode(DEFAULT_MODE)
    if (theme === "dark") toggleTheme()
    if (collapsed) toggleCollapsed()
  }

  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setOpen(!open)}
        className="fixed right-4 bottom-20 z-40 h-10 w-10 rounded-full shadow-lg border border-border bg-background hover:bg-muted transition-all duration-200 hover:scale-105"
        title="Theme Customizer"
      >
        <Settings className="size-4" />
      </Button>

      <div className={cn(
        "fixed right-0 top-0 z-50 h-full w-80 border-l border-border bg-background shadow-2xl transition-transform duration-300 ease-in-out",
        open ? "translate-x-0" : "translate-x-full"
      )}>
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <h3 className="text-sm font-semibold">Theme Customizer</h3>
          <button onClick={() => setOpen(false)} className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted transition-colors cursor-pointer">
            <X className="size-4" />
          </button>
        </div>

        <div className="overflow-y-auto h-full pb-20">
          <div className="space-y-6 p-4">
            <div>
              <p className="text-xs font-medium text-muted-foreground mb-3">SIDEBAR MODE</p>
              <div className="space-y-1">
                {sidebarOptions.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => setMode(opt.value)}
                    className={cn(
                      "flex cursor-pointer w-full items-center gap-3 rounded-lg border px-3 py-2.5 text-left text-sm transition-colors",
                      mode === opt.value ? "border-primary bg-primary/5 text-primary font-medium ring-1 ring-primary" : "border-border hover:bg-muted hover:border-foreground/20"
                    )}
                  >
                    <PanelLeft className={cn("size-4", mode === opt.value ? "text-primary" : "text-muted-foreground")} />
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-medium text-muted-foreground mb-3">COLOR SCHEME</p>
              <div className="flex flex-wrap gap-2">
                {colorSchemes.map((c) => (
                  <button
                    key={c.name}
                    onClick={() => setPrimaryColor(c.primary)}
                    className={cn(
                      "flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-1.5 text-xs transition-all",
                      primaryColor === c.primary
                        ? "border-primary ring-1 ring-primary bg-primary/5"
                        : "border-border hover:border-muted-foreground/30 hover:bg-muted"
                    )}
                  >
                    <span className="size-3.5 rounded-full" style={{ backgroundColor: c.primary }} />
                    {c.name}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-medium text-muted-foreground mb-3">APPEARANCE</p>
              <div className="flex gap-2">
                <button
                  onClick={() => { if (theme !== "light") toggleTheme() }}
                  className={cn(
                    "flex cursor-pointer flex-1 items-center justify-center gap-2 rounded-lg border py-2 text-sm transition-all",
                    mounted && theme === "light" ? "border-primary bg-primary/5 text-primary" : "border-border hover:bg-muted hover:border-foreground/20"
                  )}
                >
                  <Sun className="size-4" />
                  Light
                </button>
                <button
                  onClick={() => { if (theme !== "dark") toggleTheme() }}
                  className={cn(
                    "flex cursor-pointer flex-1 items-center justify-center gap-2 rounded-lg border py-2 text-sm transition-all",
                    mounted && theme === "dark" ? "border-primary bg-primary/5 text-primary" : "border-border hover:bg-muted hover:border-foreground/20"
                  )}
                >
                  <Moon className="size-4" />
                  Dark
                </button>
              </div>
            </div>

            <div>
              <p className="text-xs font-medium text-muted-foreground mb-3">SIDEBAR COLLAPSE</p>
              <button
                onClick={toggleCollapsed}
                className={cn(
                  "flex cursor-pointer w-full items-center gap-3 rounded-lg border px-3 py-2 text-sm transition-all",
                  collapsed ? "border-primary bg-primary/5 text-primary" : "border-border hover:bg-muted hover:border-foreground/20"
                )}
              >
                <PanelLeft className="size-4" />
                <span className="flex-1 text-left">Collapsed Sidebar</span>
                <div className={cn(
                  "h-5 w-9 rounded-full transition-colors",
                  collapsed ? "bg-primary" : "bg-muted-foreground/30"
                )}>
                  <div className={cn(
                    "size-4 rounded-full bg-white shadow-sm transition-transform",
                    collapsed ? "translate-x-[18px]" : "translate-x-1"
                  )} />
                </div>
              </button>
            </div>

            <div className="border-t border-border pt-4">
              <Button variant="outline" size="sm" onClick={handleReset} className="w-full gap-2 text-muted-foreground hover:text-foreground">
                <RotateCcw className="size-3.5" />
                Reset All to Default
              </Button>
            </div>
          </div>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-40 bg-black/20" onClick={() => setOpen(false)} />
      )}
    </>
  )
}
