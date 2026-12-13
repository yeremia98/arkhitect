"use client"

import { useEffect } from "react"
import { AlertTriangle } from "lucide-react"

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="flex flex-col items-center text-center max-w-sm">
        <div className="mb-4 flex size-20 items-center justify-center rounded-full bg-muted">
          <AlertTriangle className="size-10 text-destructive" />
        </div>
        <h1 className="text-6xl font-bold text-foreground">500</h1>
        <h2 className="mt-2 text-xl font-semibold text-foreground">Something went wrong</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          An unexpected error occurred. Please try again later.
        </p>
        <button
          onClick={reset}
          className="mt-6 inline-flex h-9 items-center justify-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/80 transition-colors"
        >
          Try Again
        </button>
      </div>
    </div>
  )
}
