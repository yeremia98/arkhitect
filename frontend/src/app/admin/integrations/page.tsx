"use client"

import { Puzzle, Check, Link2, Unlink } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const integrations = [
  { name: "Slack", description: "Send notifications to Slack channels", connected: true, color: "bg-[#4A154B]" },
  { name: "GitHub", description: "Sync issues and pull requests", connected: true, color: "bg-[#24292F]" },
  { name: "Jira", description: "Bi-directional Jira ticket sync", connected: false, color: "bg-[#0052CC]" },
  { name: "Stripe", description: "Payment processing integration", connected: true, color: "bg-[#635BFF]" },
  { name: "SendGrid", description: "Email delivery and tracking", connected: false, color: "bg-[#1A82E2]" },
  { name: "Notion", description: "Sync documentation and wikis", connected: false, color: "bg-[#151515]" },
  { name: "HubSpot", description: "CRM data synchronization", connected: false, color: "bg-[#FF7A59]" },
  { name: "GitLab", description: "CI/CD pipeline integration", connected: true, color: "bg-[#FC6D26]" },
]

export default function IntegrationsPage() {
  const [list, setList] = useState(integrations)

  const toggleConnection = (name: string) => {
    setList((prev) => prev.map((i) => i.name === name ? { ...i, connected: !i.connected } : i))
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Integrations</h1>
        <p className="text-sm text-muted-foreground mt-1">Connect your favorite tools and services.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {list.map((item) => (
          <Card key={item.name}>
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className={`flex size-10 items-center justify-center rounded-lg ${item.color}`}>
                    <span className="text-sm font-bold text-white">{item.name.charAt(0)}</span>
                  </div>
                  <div>
                    <h3 className="font-medium">{item.name}</h3>
                    <p className="text-xs text-muted-foreground mt-0.5">{item.description}</p>
                  </div>
                </div>
                <Badge variant={item.connected ? "default" : "secondary"}>{item.connected ? "Connected" : "Disconnected"}</Badge>
              </div>
              <Button variant={item.connected ? "outline" : "default"} size="sm" className="mt-4 w-full" onClick={() => toggleConnection(item.name)}>
                {item.connected ? <><Unlink className="mr-1.5 size-4" /> Disconnect</> : <><Link2 className="mr-1.5 size-4" /> Connect</>}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
