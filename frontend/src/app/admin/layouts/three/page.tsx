"use client"

import { Card, CardContent } from "@/components/ui/card"

export default function LayoutThreePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Layout Three</h1>
        <p className="text-sm text-muted-foreground mt-1">Three column layout with left sidebar and right panel.</p>
      </div>
      <Card><CardContent className="flex h-20 items-center justify-center rounded-lg bg-muted/50 p-4"><p className="text-sm text-muted-foreground">Header Region</p></CardContent></Card>
      <div className="grid gap-4 lg:grid-cols-4">
        <Card className="lg:col-span-1"><CardContent className="flex h-96 items-center justify-center rounded-lg bg-muted/50 p-4"><p className="text-sm text-muted-foreground">Left (1/4)</p></CardContent></Card>
        <Card className="lg:col-span-2"><CardContent className="flex h-96 items-center justify-center rounded-lg bg-muted/50 p-4"><p className="text-sm text-muted-foreground">Center (2/4)</p></CardContent></Card>
        <Card className="lg:col-span-1"><CardContent className="flex h-96 items-center justify-center rounded-lg bg-muted/50 p-4"><p className="text-sm text-muted-foreground">Right (1/4)</p></CardContent></Card>
      </div>
      <Card><CardContent className="flex h-16 items-center justify-center rounded-lg bg-muted/50 p-4"><p className="text-sm text-muted-foreground">Footer Region</p></CardContent></Card>
    </div>
  )
}
