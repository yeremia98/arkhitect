"use client"

import { Card, CardContent } from "@/components/ui/card"

export default function LayoutSixPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Layout Six</h1>
        <p className="text-sm text-muted-foreground mt-1">Compact dashboard layout.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card><CardContent className="flex h-20 items-center justify-center rounded-lg bg-muted/50 p-4"><p className="text-sm text-muted-foreground">Metric 1</p></CardContent></Card>
        <Card><CardContent className="flex h-20 items-center justify-center rounded-lg bg-muted/50 p-4"><p className="text-sm text-muted-foreground">Metric 2</p></CardContent></Card>
        <Card><CardContent className="flex h-20 items-center justify-center rounded-lg bg-muted/50 p-4"><p className="text-sm text-muted-foreground">Metric 3</p></CardContent></Card>
        <Card><CardContent className="flex h-20 items-center justify-center rounded-lg bg-muted/50 p-4"><p className="text-sm text-muted-foreground">Metric 4</p></CardContent></Card>
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2"><CardContent className="flex h-72 items-center justify-center rounded-lg bg-muted/50 p-4"><p className="text-sm text-muted-foreground">Main Chart</p></CardContent></Card>
        <Card><CardContent className="flex h-72 items-center justify-center rounded-lg bg-muted/50 p-4"><p className="text-sm text-muted-foreground">Activity Feed</p></CardContent></Card>
      </div>
      <Card><CardContent className="flex h-48 items-center justify-center rounded-lg bg-muted/50 p-4"><p className="text-sm text-muted-foreground">Data Table</p></CardContent></Card>
    </div>
  )
}
