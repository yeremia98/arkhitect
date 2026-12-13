"use client"

import { useState } from "react"
import { X, Upload, Calendar, Clock } from "lucide-react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

const colorSwatches = [
  "#ef4444", "#f97316", "#f59e0b", "#10b981",
  "#06b6d4", "#3758f9", "#8b5cf6", "#d946ef",
  "#ec4899", "#14b8a6", "#84cc16", "#64748b",
]

export default function AdvancedInputs() {
  const [tags, setTags] = useState(["React", "Next.js", "Tailwind"])
  const [dragOver, setDragOver] = useState(false)
  const [selectedColor, setSelectedColor] = useState(colorSwatches[5])
  const [phone, setPhone] = useState("")
  const [cc, setCc] = useState("")
  const [multiSelectTags, setMultiSelectTags] = useState(["Design", "Development"])

  function addTag(e: React.KeyboardEvent<HTMLInputElement>) {
    const val = (e.target as HTMLInputElement).value.trim()
    if (e.key === "Enter" && val && !tags.includes(val)) {
      setTags([...tags, val])
      ;(e.target as HTMLInputElement).value = ""
    }
  }

  function removeTag(tag: string) {
    setTags(tags.filter((t) => t !== tag))
  }

  function formatPhone(val: string) {
    const digits = val.replace(/\D/g, "").slice(0, 10)
    if (digits.length < 4) return digits
    if (digits.length < 7) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`
    return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`
  }

  function formatCC(val: string) {
    const digits = val.replace(/\D/g, "").slice(0, 16)
    return digits.replace(/(\d{4})(?=\d)/g, "$1 ")
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Advanced Inputs</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Advanced form controls and custom input components.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Multi-Select</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Label>Select categories</Label>
          <div className="flex min-h-8 flex-wrap items-center gap-1.5 rounded-lg border border-input bg-transparent px-2.5 py-1.5 text-sm">
            {multiSelectTags.map((t) => (
              <span
                key={t}
                className="inline-flex items-center gap-1 rounded-md bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary"
              >
                {t}
                <button type="button" onClick={() => setMultiSelectTags(multiSelectTags.filter((x) => x !== t))}>
                  <X className="size-3 hover:text-destructive" />
                </button>
              </span>
            ))}
            <button
              type="button"
              className="text-muted-foreground hover:text-foreground text-xs"
              onClick={() => {
                const opts = ["Design", "Development", "Marketing", "Sales"]
                const next = opts.find((o) => !multiSelectTags.includes(o))
                if (next) setMultiSelectTags([...multiSelectTags, next])
              }}
            >
              + Add
            </button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Tag Input</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Label htmlFor="tag-input">Add tags</Label>
          <div className="flex min-h-8 flex-wrap items-center gap-1.5 rounded-lg border border-input bg-transparent px-2.5 py-1.5 text-sm focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50">
            {tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1 rounded-md bg-secondary px-2 py-0.5 text-xs font-medium"
              >
                {tag}
                <button type="button" onClick={() => removeTag(tag)}>
                  <X className="size-3 hover:text-destructive" />
                </button>
              </span>
            ))}
            <input
              id="tag-input"
              type="text"
              placeholder={tags.length === 0 ? "Type and press Enter..." : ""}
              onKeyDown={addTag}
              className="min-w-[100px] flex-1 border-0 bg-transparent p-0 text-sm outline-none placeholder:text-muted-foreground"
            />
          </div>
          <p className="text-xs text-muted-foreground">Press Enter to add a tag</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>File Uploader</CardTitle>
        </CardHeader>
        <CardContent>
          <div
            className={cn(
              "flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed p-10 transition-colors",
              dragOver
                ? "border-primary bg-primary/5"
                : "border-border hover:border-muted-foreground/40"
            )}
            onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => { e.preventDefault(); setDragOver(false) }}
          >
            <Upload className="size-10 text-muted-foreground mb-3" />
            <p className="text-sm font-medium">
              <span className="text-primary cursor-pointer">Browse files</span> or drag and drop
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Supported formats: PNG, JPG, PDF, DOCX up to 10MB
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Date / Time Pickers</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="date">Date</Label>
              <div className="relative">
                <Input id="date" type="date" className="pr-9" />
                <Calendar className="pointer-events-none absolute right-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="time">Time</Label>
              <div className="relative">
                <Input id="time" type="time" className="pr-9" />
                <Clock className="pointer-events-none absolute right-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Color Picker</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-6 gap-3 sm:grid-cols-6">
            {colorSwatches.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setSelectedColor(c)}
                className={cn(
                  "h-9 w-full rounded-lg ring-offset-2 ring-offset-background transition-all",
                  selectedColor === c && "ring-2 ring-[var(--primary)] scale-110"
                )}
                style={{ backgroundColor: c }}
                aria-label={`Select color ${c}`}
              />
            ))}
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-muted-foreground">Selected:</span>
            <span
              className="inline-block size-6 rounded-md border"
              style={{ backgroundColor: selectedColor }}
            />
            <span className="text-xs font-mono text-muted-foreground">{selectedColor}</span>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Input Mask</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="phone">Phone</Label>
            <Input
              id="phone"
              type="text"
              placeholder="(###) ###-####"
              value={phone}
              onChange={(e) => setPhone(formatPhone(e.target.value))}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="cc">Credit Card</Label>
            <Input
              id="cc"
              type="text"
              placeholder="#### #### #### ####"
              value={cc}
              onChange={(e) => setCc(formatCC(e.target.value))}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
