"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Command } from "lucide-react"

export default function CommandPalettePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Command Palette</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Quick navigation dialog triggered by <kbd className="rounded border border-border bg-muted px-1.5 py-0.5 text-xs font-mono"><Command className="size-3 inline" /> K</kbd>.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Usage</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-muted-foreground">
          <p>Press <kbd className="rounded border border-border bg-muted px-1.5 py-0.5 text-xs font-mono">Ctrl+K</kbd> or <kbd className="rounded border border-border bg-muted px-1.5 py-0.5 text-xs font-mono">Cmd+K</kbd> to open the command palette.</p>
          <p>Type to filter pages. Use arrow keys to navigate, Enter to select.</p>
          <p>Escape or click outside to close.</p>
          <p>The <code className="rounded bg-muted px-1.5 py-0.5 text-xs font-mono">{"<CommandPalette />"}</code> component is rendered in the admin layout.</p>
        </CardContent>
      </Card>
    </div>
  )
}
