"use client"

import { ShieldX, RefreshCw } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export default function Error503Page() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <Card className="w-full max-w-md">
        <CardContent className="flex flex-col items-center p-8 text-center">
          <div className="flex size-20 items-center justify-center rounded-full bg-orange-100 dark:bg-orange-900/20">
            <ShieldX className="size-10 text-orange-600 dark:text-orange-400" />
          </div>
          <h1 className="mt-6 text-3xl font-bold">503</h1>
          <p className="mt-2 text-lg font-medium">Service Unavailable</p>
          <p className="mt-1 text-sm text-muted-foreground">The server is temporarily unable to handle the request. Please try again later.</p>
          <div className="mt-6 flex gap-3">
            <Link href="/admin" className="inline-flex items-center justify-center rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/80">Back to Dashboard</Link>
            <Button variant="outline" onClick={() => window.location.reload()}>
              <RefreshCw className="mr-1.5 size-4" /> Retry
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
