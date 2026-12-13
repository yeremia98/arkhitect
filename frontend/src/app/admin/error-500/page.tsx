"use client"

import { Server } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"

export default function Error500Page() {
  return (
    <div className="flex min-h-[calc(100vh-8rem)] items-center justify-center">
      <Card className="w-full max-w-md">
        <CardContent className="flex flex-col items-center py-12 text-center">
          <div className="mb-4 flex size-20 items-center justify-center rounded-full bg-destructive/10">
            <Server className="size-10 text-destructive" />
          </div>
          <h1 className="text-6xl font-bold">500</h1>
          <h2 className="mt-2 text-xl font-semibold">Internal Server Error</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            An unexpected error occurred. Please try again later.
          </p>
          <div className="mt-6 flex gap-3">
            <Button variant="outline" onClick={() => window.location.reload()}>
              Refresh Page
            </Button>
            <Link href="/admin">
              <Button>Back to Dashboard</Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
