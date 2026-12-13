"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useToast } from "@/contexts/toast-context"
import { cn } from "@/lib/utils"

const positions = [
  { value: "top-right" as const, label: "Top Right" },
  { value: "top-center" as const, label: "Top Center" },
  { value: "bottom-right" as const, label: "Bottom Right" },
]

export default function ToastDemoPage() {
  const { toast } = useToast()
  const [pos, setPos] = useState<"top-right" | "top-center" | "bottom-right">("bottom-right")

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Toast Notifications</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Pilih posisi, lalu klik salah satu tipe notifikasi untuk mencoba.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Position</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {positions.map((p) => (
              <button
                key={p.value}
                onClick={() => setPos(p.value)}
                className={cn(
                  "rounded-lg border px-4 py-2 text-sm font-medium transition-all",
                  pos === p.value ? "border-primary bg-primary/5 text-primary" : "border-border text-muted-foreground hover:bg-muted"
                )}
              >
                {p.label}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Success</CardTitle>
          </CardHeader>
          <CardContent>
            <Button className="w-full" onClick={() => toast({ type: "success", title: "Saved successfully!", description: "Your changes have been saved.", position: pos })}>
              Show Success
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Error</CardTitle>
          </CardHeader>
          <CardContent>
            <Button variant="destructive" className="w-full" onClick={() => toast({ type: "error", title: "Error occurred", description: "Something went wrong.", position: pos })}>
              Show Error
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Warning</CardTitle>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="w-full" onClick={() => toast({ type: "warning", title: "Session expiring", description: "Your session will expire in 5 minutes.", position: pos })}>
              Show Warning
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Info</CardTitle>
          </CardHeader>
          <CardContent>
            <Button variant="secondary" className="w-full" onClick={() => toast({ type: "info", title: "New update", description: "Version 2.1.0 is ready.", position: pos })}>
              Show Info
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Duration</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-3">
          <Button variant="outline" onClick={() => toast({ type: "info", title: "Quick (1.5s)", position: pos, duration: 1500 })}>
            1.5 detik
          </Button>
          <Button variant="outline" onClick={() => toast({ type: "success", title: "Sticky!", description: "Klik X untuk tutup.", position: pos, duration: 999999 })}>
            Sticky (manual)
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
