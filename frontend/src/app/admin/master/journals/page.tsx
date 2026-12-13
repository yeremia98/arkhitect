"use client"

import { useState } from "react"
import { Plus, Search, FileText, Edit, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

const journals = [
  { id: "JRN-001", name: "General Journal", type: "Standard", entries: 145, status: "active" as const },
  { id: "JRN-002", name: "Purchase Journal", type: "Special", entries: 89, status: "active" as const },
  { id: "JRN-003", name: "Sales Journal", type: "Special", entries: 234, status: "active" as const },
  { id: "JRN-004", name: "Cash Receipts", type: "Special", entries: 167, status: "active" as const },
  { id: "JRN-005", name: "Cash Disbursements", type: "Special", entries: 98, status: "inactive" as const },
]

export default function JournalsPage() {
  const [search, setSearch] = useState("")
  const filtered = journals.filter((j) => j.name.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div><h1 className="text-2xl font-bold tracking-tight text-foreground">Journal Types</h1><p className="text-sm text-muted-foreground mt-1">Journal configuration</p></div>
        <Button className="cursor-pointer gap-2"><Plus className="h-4 w-4" /> Add Journal</Button>
      </div>
      <Separator />
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search journals..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>
      <Card><CardContent className="p-0">
        <table className="w-full">
          <thead><tr className="border-b border-border">
            <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-4 py-3">Journal</th>
            <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-4 py-3">Type</th>
            <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-4 py-3">Entries</th>
            <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-4 py-3">Status</th>
            <th className="text-right text-xs font-medium text-muted-foreground uppercase tracking-wider px-4 py-3">Actions</th>
          </tr></thead>
          <tbody>{filtered.map((j) => (
            <tr key={j.id} className="border-b border-border/50 last:border-0 hover:bg-muted/30">
              <td className="px-4 py-3"><div className="flex items-center gap-3"><div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary"><FileText className="h-4 w-4" /></div><div><p className="text-sm font-medium">{j.name}</p><p className="text-xs text-muted-foreground">{j.id}</p></div></div></td>
              <td className="px-4 py-3 text-sm">{j.type}</td>
              <td className="px-4 py-3 text-sm">{j.entries}</td>
              <td className="px-4 py-3"><span className="inline-flex h-5 items-center rounded-full px-2 text-xs font-medium bg-muted text-muted-foreground capitalize">j.status</span></td>
              <td className="px-4 py-3 text-right"><div className="flex justify-end gap-1">
                <Button variant="ghost" size="icon" className="h-8 w-8 cursor-pointer"><Edit className="h-3.5 w-3.5" /></Button>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-red-500 hover:text-red-600 cursor-pointer"><Trash2 className="h-3.5 w-3.5" /></Button>
              </div></td>
            </tr>
          ))}</tbody>
        </table>
      </CardContent></Card>
    </div>
  )
}
