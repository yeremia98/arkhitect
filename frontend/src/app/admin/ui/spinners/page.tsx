"use client"

import { useState, useEffect } from "react"
import { Loader2, RefreshCw, Clock, Activity } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function SpinnersPage() {
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => setLoading(true), 3000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Spinners</h1>
        <p className="text-sm text-muted-foreground mt-1">Loading spinner indicators for async operations with various sizes, colors, and animations.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Spinner Sizes</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap items-end gap-10">
          {[
            { size: "size-4", stroke: 2, label: "XS" },
            { size: "size-5", stroke: 2, label: "SM" },
            { size: "size-6", stroke: 2, label: "MD" },
            { size: "size-8", stroke: 2.5, label: "LG" },
            { size: "size-10", stroke: 3, label: "XL" },
          ].map((s) => (
            <div key={s.label} className="flex flex-col items-center gap-3">
              <Loader2 className={`${s.size} animate-spin text-primary`} strokeWidth={s.stroke} />
              <span className="text-xs text-muted-foreground">{s.label} — {s.size.replace("size-", "")}px</span>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Spinner Colors</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-10">
          {[
            { color: "text-primary", label: "Primary" },
            { color: "text-green-500 dark:text-green-400", label: "Success" },
            { color: "text-red-500 dark:text-red-400", label: "Error" },
            { color: "text-yellow-500 dark:text-yellow-400", label: "Warning" },
            { color: "text-blue-500 dark:text-blue-400", label: "Info" },
            { color: "text-purple-500 dark:text-purple-400", label: "Purple" },
            { color: "text-pink-500 dark:text-pink-400", label: "Pink" },
            { color: "text-muted-foreground", label: "Muted" },
          ].map((s) => (
            <div key={s.label} className="flex flex-col items-center gap-3">
              <Loader2 className={`size-6 animate-spin ${s.color}`} strokeWidth={2} />
              <span className="text-xs text-muted-foreground">{s.label}</span>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Spinner Styles</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap items-center gap-10">
          <div className="flex flex-col items-center gap-3">
            <Loader2 className="size-6 animate-spin text-primary" />
            <span className="text-xs text-muted-foreground">Rotating</span>
          </div>
          <div className="flex flex-col items-center gap-3">
            <RefreshCw className="size-6 animate-spin text-green-500" />
            <span className="text-xs text-muted-foreground">Refresh</span>
          </div>
          <div className="flex flex-col items-center gap-3">
            <Clock className="size-6 animate-pulse text-yellow-500" />
            <span className="text-xs text-muted-foreground">Pulse</span>
          </div>
          <div className="flex flex-col items-center gap-3">
            <div className="flex gap-1">
              {[300, 500, 700].map((delay) => (
                <div key={delay} className="size-2 animate-bounce rounded-full bg-primary" style={{ animationDelay: `${delay}ms` }} />
              ))}
            </div>
            <span className="text-xs text-muted-foreground">Bounce</span>
          </div>
          <div className="flex flex-col items-center gap-3">
            <Activity className="size-6 text-blue-500" />
            <span className="text-xs text-muted-foreground">Activity</span>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Loading States</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Button disabled className="opacity-70">
              <Loader2 className="mr-2 size-4 animate-spin" /> Loading
            </Button>
            <Button variant="outline" disabled className="opacity-70">
              <Loader2 className="mr-2 size-4 animate-spin" /> Saving...
            </Button>
            <Button variant="secondary" disabled className="opacity-70">
              <Loader2 className="mr-2 size-4 animate-spin" /> Processing
            </Button>
            <Button variant="destructive" disabled className="opacity-70">
              <Loader2 className="mr-2 size-4 animate-spin" /> Deleting
            </Button>
          </div>

          <div className="rounded-lg border p-6">
            <div className="flex flex-col items-center gap-3">
              <Loader2 className="size-8 animate-spin text-primary" />
              <p className="text-sm font-medium">Loading content...</p>
              <p className="text-xs text-muted-foreground">Please wait while we fetch your data</p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-lg border bg-muted/30 p-4">
            <Loader2 className="size-5 animate-spin text-primary" />
            <div className="flex-1">
              <p className="text-sm font-medium">Synchronizing data</p>
              <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                <div className="h-full w-2/3 animate-pulse rounded-full bg-primary" />
              </div>
            </div>
            <span className="text-xs text-muted-foreground">67%</span>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Skeleton Loading</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="size-12 animate-pulse rounded-full bg-muted" />
            <div className="flex-1 space-y-2">
              <div className="h-4 w-1/3 animate-pulse rounded bg-muted" />
              <div className="h-3 w-1/2 animate-pulse rounded bg-muted/60" />
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="space-y-3 rounded-lg border p-4">
                <div className="aspect-video animate-pulse rounded-lg bg-muted" />
                <div className="h-4 w-3/4 animate-pulse rounded bg-muted" />
                <div className="h-3 w-1/2 animate-pulse rounded bg-muted/60" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
