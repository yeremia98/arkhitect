"use client"

import { Card, CardContent } from "@/components/ui/card"

export default function OverviewPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Overview</h1>
        <p className="text-sm text-muted-foreground mt-1">Overview dashboard page.</p>
      </div>

      <Card>
        <CardContent className="flex items-center justify-center py-20">
          <div className="flex flex-col items-center gap-2 rounded-xl border-2 border-dashed border-border p-16 text-center">
            <p className="text-sm text-muted-foreground">Overview content here</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
