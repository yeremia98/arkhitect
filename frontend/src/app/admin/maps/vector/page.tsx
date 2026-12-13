"use client"

import { Globe } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const regions = [
  { name: "North America", visitors: 45230, change: "+12%" },
  { name: "Europe", visitors: 32180, change: "+8%" },
  { name: "Asia Pacific", visitors: 28150, change: "+15%" },
  { name: "Latin America", visitors: 12450, change: "+5%" },
  { name: "Middle East", visitors: 8930, change: "+22%" },
  { name: "Africa", visitors: 5210, change: "+3%" },
]

export default function VectorMapPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Vector Map</h1>
        <p className="text-sm text-muted-foreground mt-1">World map visualization with regional data.</p>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardContent className="flex h-96 items-center justify-center p-4">
            <div className="flex size-full flex-col items-center justify-center rounded-lg bg-gradient-to-br from-muted to-primary/5">
              <Globe className="mb-2 size-16 text-primary/30" />
              <p className="text-sm text-muted-foreground">Vector Map</p>
              <p className="text-xs text-muted-foreground/60">Vector map visualization will render here</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Regional Data</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            {regions.map((r) => (
              <div key={r.name}>
                <div className="flex items-center justify-between mb-1 text-sm">
                  <span>{r.name}</span>
                  <span className="text-muted-foreground">{r.visitors.toLocaleString()} visitors</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-2 flex-1 rounded-full bg-muted">
                    <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${(r.visitors / 45230) * 100}%` }} />
                  </div>
                  <span className="text-xs font-medium text-green-600 dark:text-green-400">{r.change}</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
