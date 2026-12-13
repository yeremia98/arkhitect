"use client"

import { useState } from "react"
import { ChevronRight, Home, Loader2 } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const breadcrumbItems = [
  { label: "Home", href: "#" },
  { label: "Category", href: "#" },
  { label: "Subcategory", href: "#" },
  { label: "Current Page", href: null },
]

export default function BreadcrumbsPage() {
  const [currentPage, setCurrentPage] = useState(1)
  const totalPages = 5

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Breadcrumbs, Spinners & Pagination</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Navigation breadcrumbs, loading spinners, and pagination controls.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Breadcrumb</CardTitle>
        </CardHeader>
        <CardContent>
          <nav className="flex items-center gap-1.5 text-sm">
            {breadcrumbItems.map((item, i) => (
              <span key={i} className="flex items-center gap-1.5">
                {i === 0 && <Home className="size-3.5" />}
                {item.href ? (
                  <a
                    href={item.href}
                    className="text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </a>
                ) : (
                  <span className="font-medium text-foreground">{item.label}</span>
                )}
                {i < breadcrumbItems.length - 1 && (
                  <ChevronRight className="size-3.5 text-muted-foreground/50" />
                )}
              </span>
            ))}
          </nav>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Spinners</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap items-end gap-6">
            <div className="flex flex-col items-center gap-2">
              <Loader2 className="size-4 animate-spin text-muted-foreground" />
              <span className="text-xs text-muted-foreground">XS</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Loader2 className="size-5 animate-spin text-muted-foreground" />
              <span className="text-xs text-muted-foreground">SM</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Loader2 className="size-6 animate-spin text-primary" />
              <span className="text-xs text-muted-foreground">MD</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Loader2 className="size-8 animate-spin text-primary" />
              <span className="text-xs text-muted-foreground">LG</span>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-lg border p-3">
            <Loader2 className="size-5 animate-spin text-primary" />
            <div>
              <p className="text-sm font-medium">Loading</p>
              <p className="text-xs text-muted-foreground">Please wait while we process your request...</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Pagination</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center gap-1">
            <Button
              variant="outline"
              size="sm"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            >
              Prev
            </Button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <Button
                key={page}
                variant={currentPage === page ? "default" : "outline"}
                size="sm"
                className="min-w-9"
                onClick={() => setCurrentPage(page)}
              >
                {page}
              </Button>
            ))}
            <Button
              variant="outline"
              size="sm"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            >
              Next
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
