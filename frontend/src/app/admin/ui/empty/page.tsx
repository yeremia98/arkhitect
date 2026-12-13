"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { EmptyState } from "@/components/ui/empty-state"
import { useToast } from "@/contexts/toast-context"
import { ShoppingCart, Mail, Search } from "lucide-react"

export default function EmptyStatePage() {
  const { toast } = useToast()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Empty State</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Placeholder UI for empty data with icon, title, description, and optional action.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardContent className="p-0">
            <EmptyState
              title="No orders yet"
              description="Your orders will appear here once you start selling."
              action={{ label: "Browse Products", onClick: () => toast({ type: "info", title: "Navigating..." }) }}
            />
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-0">
            <EmptyState
              icon={Mail}
              title="Inbox is empty"
              description="No messages yet. Start a conversation to see them here."
            />
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-0">
            <EmptyState
              icon={Search}
              title="No results found"
              description="Try adjusting your search or filter to find what you're looking for."
            />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Usage</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-muted-foreground">
          <p><code className="rounded bg-muted px-1.5 py-0.5 text-xs font-mono">icon</code> — Optional icon (default: Inbox)</p>
          <p><code className="rounded bg-muted px-1.5 py-0.5 text-xs font-mono">title</code> — Required heading</p>
          <p><code className="rounded bg-muted px-1.5 py-0.5 text-xs font-mono">description</code> — Optional subtext</p>
          <p><code className="rounded bg-muted px-1.5 py-0.5 text-xs font-mono">action</code> — Optional {`{ label, onClick }`} button</p>
        </CardContent>
      </Card>
    </div>
  )
}
