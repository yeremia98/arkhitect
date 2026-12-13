"use client"

import { Card, CardContent } from "@/components/ui/card"

export default function LayoutFourPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Layout Four</h1>
        <p className="text-sm text-muted-foreground mt-1">Dashboard layout with cards grid.</p>
      </div>
      <Card><CardContent className="flex h-20 items-center justify-center rounded-lg bg-muted/50 p-4"><p className="text-sm text-muted-foreground">Header</p></CardContent></Card>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {["Stat 1", "Stat 2", "Stat 3", "Stat 4"].map((s) => (
          <Card key={s}><CardContent className="flex h-24 items-center justify-center rounded-lg bg-muted/50 p-4"><p className="text-sm text-muted-foreground">{s}</p></CardContent></Card>
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <Card><CardContent className="flex h-72 items-center justify-center rounded-lg bg-muted/50 p-4"><p className="text-sm text-muted-foreground">Chart Area</p></CardContent></Card>
        <Card><CardContent className="flex h-72 items-center justify-center rounded-lg bg-muted/50 p-4"><p className="text-sm text-muted-foreground">Chart Area</p></CardContent></Card>
      </div>
    </div>
  )
}
