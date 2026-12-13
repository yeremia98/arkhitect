import Link from "next/link"
import { Compass } from "lucide-react"

export default function GlobalNotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="flex flex-col items-center text-center max-w-sm">
        <div className="mb-4 flex size-20 items-center justify-center rounded-full bg-muted">
          <Compass className="size-10 text-muted-foreground" />
        </div>
        <h1 className="text-6xl font-bold text-foreground">404</h1>
        <h2 className="mt-2 text-xl font-semibold text-foreground">Page Not Found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link
          href="/admin"
          className="mt-6 inline-flex h-9 items-center justify-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/80 transition-colors"
        >
          Back to Dashboard
        </Link>
      </div>
    </div>
  )
}
