"use client"

import { useState } from "react"
import { Plus, Copy, Eye, EyeOff, Trash2, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table"

const initialKeys = [
  { id: 1, name: "Production API Key", key: "sk-prod-a1b2c3d4e5f6g7h8i9j0", created: "2026-01-15", status: "Active" as const },
  { id: 2, name: "Staging API Key", key: "sk-stag-k1l2m3n4o5p6q7r8s9t0", created: "2026-02-20", status: "Active" as const },
  { id: 3, name: "Development API Key", key: "sk-dev-u1v2w3x4y5z6a7b8c9d0", created: "2026-03-10", status: "Revoked" as const },
]

export default function APIKeysPage() {
  const [keys, setKeys] = useState(initialKeys)
  const [visible, setVisible] = useState<Record<number, boolean>>({})
  const [copiedId, setCopiedId] = useState<number | null>(null)

  const toggleVisibility = (id: number) => setVisible((p) => ({ ...p, [id]: !p[id] }))

  const handleCopy = (id: number, key: string) => {
    navigator.clipboard.writeText(key)
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  const handleRevoke = (id: number) => setKeys((prev) => prev.map((k) => k.id === id ? { ...k, status: "Revoked" as const } : k))

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">API Keys</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage your API keys for external integrations.</p>
        </div>
        <Button><Plus className="mr-1.5 size-4" /> Generate Key</Button>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Your API Keys</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>API Key</TableHead>
                <TableHead>Created</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="w-32">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {keys.map((k) => (
                <TableRow key={k.id}>
                  <TableCell className="font-medium">{k.name}</TableCell>
                  <TableCell>
                    <code className="rounded bg-muted px-2 py-0.5 text-xs font-mono">
                      {visible[k.id] ? k.key : `${k.key.slice(0, 12)}...`}
                    </code>
                  </TableCell>
                  <TableCell>{k.created}</TableCell>
                  <TableCell><Badge variant={k.status === "Active" ? "default" : "secondary"}>{k.status}</Badge></TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      <Button variant="ghost" size="icon-xs" onClick={() => toggleVisibility(k.id)}>
                        {visible[k.id] ? <EyeOff className="size-3.5" /> : <Eye className="size-3.5" />}
                      </Button>
                      <Button variant="ghost" size="icon-xs" onClick={() => handleCopy(k.id, k.key)}>
                        {copiedId === k.id ? <Check className="size-3.5 text-green-500 dark:text-green-400" /> : <Copy className="size-3.5" />}
                      </Button>
                      <Button variant="ghost" size="icon-xs" onClick={() => handleRevoke(k.id)}>
                        <Trash2 className="size-3.5 text-red-500 dark:text-red-400" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
