"use client"

import { Compass } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"

export default function Error404Page() {
  return (
    <div className="flex min-h-[calc(100vh-8rem)] items-center justify-center">
      <Card className="w-full max-w-md">
        <CardContent className="flex flex-col items-center py-12 text-center">
          <div className="mb-4 flex size-20 items-center justify-center rounded-full bg-muted">
            <Compass className="size-10 text-muted-foreground" />
          </div>
          <h1 className="text-6xl font-bold">404</h1>
          <h2 className="mt-2 text-xl font-semibold">Page Not Found</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            The page you are looking for does not exist or has been moved.
          </p>
          <Link href="/admin">
            <Button className="mt-6">Back to Dashboard</Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  )
}
