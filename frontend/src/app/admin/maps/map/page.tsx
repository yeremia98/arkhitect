"use client"

import { MapPin } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function MapPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Map</h1>
        <p className="text-sm text-muted-foreground mt-1">Interactive map view with location markers.</p>
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardContent className="flex h-96 items-center justify-center p-4">
            <div className="flex size-full flex-col items-center justify-center rounded-lg bg-gradient-to-br from-primary/5 to-muted">
              <MapPin className="mb-2 size-12 text-primary/40" />
              <p className="text-sm text-muted-foreground">Map View</p>
              <p className="text-xs text-muted-foreground/60">Integrated map will render here</p>
            </div>
          </CardContent>
        </Card>
        <div className="space-y-4">
          <Card>
            <CardHeader><CardTitle>Location Details</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              {[
                { name: "New York Office", address: "123 Broadway, NY 10006", status: "Active" },
                { name: "London Office", address: "45 Oxford St, London W1", status: "Active" },
                { name: "Tokyo Office", address: "2-3-1 Marunouchi, Tokyo", status: "Inactive" },
              ].map((loc) => (
                <div key={loc.name} className="rounded-lg border p-3">
                  <p className="font-medium text-sm">{loc.name}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{loc.address}</p>
                  <span className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[10px] font-medium ${loc.status === "Active" ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" : "bg-muted text-muted-foreground"}`}>{loc.status}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
