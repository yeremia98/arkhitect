"use client"

import { useState } from "react"
import { Plus, Search, Briefcase, Edit, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

const positions = [
  { id: "POS-001", title: "Senior Engineer", department: "Development", level: "Senior", slots: 5, filled: 3, status: "active" as const },
  { id: "POS-002", title: "Finance Analyst", department: "Accounting", level: "Junior", slots: 4, filled: 4, status: "active" as const },
  { id: "POS-003", title: "HR Supervisor", department: "Recruitment", level: "Supervisor", slots: 2, filled: 1, status: "active" as const },
  { id: "POS-004", title: "Operator", department: "Production", level: "Staff", slots: 20, filled: 18, status: "active" as const },
  { id: "POS-005", title: "Manager", department: "Warehouse", level: "Manager", slots: 1, filled: 0, status: "inactive" as const },
]

export default function PositionsPage() {
  const [search, setSearch] = useState("")
  const filtered = positions.filter((p) => p.title.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Job Positions</h1>
          <p className="text-sm text-muted-foreground mt-1">Role & position management</p>
        </div>
        <Button className="cursor-pointer gap-2"><Plus className="h-4 w-4" /> Add Position</Button>
      </div>
      <Separator />
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search positions..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>
      <Card>
        <CardContent className="p-0">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-4 py-3">Position</th>
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-4 py-3">Department</th>
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-4 py-3">Level</th>
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-4 py-3">Slots</th>
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-4 py-3">Filled</th>
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-4 py-3">Status</th>
                <th className="text-right text-xs font-medium text-muted-foreground uppercase tracking-wider px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p.id} className="border-b border-border/50 last:border-0 hover:bg-muted/30">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary"><Briefcase className="h-4 w-4" /></div>
                      <div><p className="text-sm font-medium">{p.title}</p><p className="text-xs text-muted-foreground">{p.id}</p></div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm">{p.department}</td>
                  <td className="px-4 py-3 text-sm">{p.level}</td>
                  <td className="px-4 py-3 text-sm">{p.slots}</td>
                  <td className="px-4 py-3 text-sm">{p.filled}</td>
                  <td className="px-4 py-3"><span className="inline-flex h-5 items-center rounded-full px-2 text-xs font-medium bg-muted text-muted-foreground capitalize">p.status</span></td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="icon" className="h-8 w-8 cursor-pointer"><Edit className="h-3.5 w-3.5" /></Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-red-500 hover:text-red-600 cursor-pointer"><Trash2 className="h-3.5 w-3.5" /></Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  )
}
