"use client"

import { Wrench } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export default function MaintenancePage() {
  return (
    <div className="flex min-h-[calc(100vh-8rem)] items-center justify-center">
      <Card className="w-full max-w-md">
        <CardContent className="flex flex-col items-center py-12 text-center">
          <div className="mb-6 flex size-20 items-center justify-center rounded-full bg-primary/10">
            <Wrench className="size-10 text-primary" />
          </div>
          <h1 className="text-2xl font-semibold">Under Maintenance</h1>
          <p className="mt-2 text-sm text-muted-foreground">We&apos;ll be back soon!</p>
          <p className="mt-4 text-sm font-medium">Estimated completion: 2 hours</p>
          <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-primary transition-all"
              style={{ width: "65%" }}
            />
          </div>
          <p className="mt-2 text-xs text-muted-foreground">65% complete</p>
        </CardContent>
      </Card>
    </div>
  )
}
