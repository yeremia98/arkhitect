"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function LayoutOnePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Layout One</h1>
        <p className="text-sm text-muted-foreground mt-1">Single column layout with sidebar.</p>
      </div>
      <div className="grid gap-4">
        <Card><CardContent className="flex h-20 items-center justify-center rounded-lg bg-muted/50 p-4"><p className="text-sm text-muted-foreground">Header Region</p></CardContent></Card>
        <div className="grid gap-4 lg:grid-cols-4">
          <Card className="lg:col-span-1"><CardContent className="flex h-64 items-center justify-center rounded-lg bg-muted/50 p-4"><p className="text-sm text-muted-foreground">Sidebar</p></CardContent></Card>
          <Card className="lg:col-span-3"><CardContent className="flex h-64 items-center justify-center rounded-lg bg-muted/50 p-4"><p className="text-sm text-muted-foreground">Main Content</p></CardContent></Card>
        </div>
        <Card><CardContent className="flex h-16 items-center justify-center rounded-lg bg-muted/50 p-4"><p className="text-sm text-muted-foreground">Footer Region</p></CardContent></Card>
      </div>
    </div>
  )
}
