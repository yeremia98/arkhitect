"use client"

import { Card, CardContent } from "@/components/ui/card"

export default function LayoutFivePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Layout Five</h1>
        <p className="text-sm text-muted-foreground mt-1">Content focused layout with full-width sections.</p>
      </div>
      <Card><CardContent className="flex h-48 items-center justify-center rounded-lg bg-muted/50 p-4"><p className="text-sm text-muted-foreground">Hero / Banner Section</p></CardContent></Card>
      <div className="grid gap-4 sm:grid-cols-2">
        <Card><CardContent className="flex h-40 items-center justify-center rounded-lg bg-muted/50 p-4"><p className="text-sm text-muted-foreground">Content Block 1</p></CardContent></Card>
        <Card><CardContent className="flex h-40 items-center justify-center rounded-lg bg-muted/50 p-4"><p className="text-sm text-muted-foreground">Content Block 2</p></CardContent></Card>
      </div>
      <Card><CardContent className="flex h-64 items-center justify-center rounded-lg bg-muted/50 p-4"><p className="text-sm text-muted-foreground">Full-width Content Area</p></CardContent></Card>
      <div className="grid gap-4 sm:grid-cols-3">
        {["Feature 1", "Feature 2", "Feature 3"].map((f) => (
          <Card key={f}><CardContent className="flex h-32 items-center justify-center rounded-lg bg-muted/50 p-4"><p className="text-sm text-muted-foreground">{f}</p></CardContent></Card>
        ))}
      </div>
    </div>
  )
}
