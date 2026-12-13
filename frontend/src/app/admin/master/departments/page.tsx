"use client"

import { useState } from "react"
import { Plus, Search, Users, Edit, Trash2, MoreHorizontal } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

const departments = [
  { id: "DEPT-001", name: "Production", division: "Operational", head: "Herman", employees: 85, status: "active" as const },
  { id: "DEPT-002", name: "Warehouse", division: "Operational", head: "Supri", employees: 42, status: "active" as const },
  { id: "DEPT-003", name: "Accounting", division: "Finance", head: "Dewi", employees: 15, status: "active" as const },
  { id: "DEPT-004", name: "Tax & Audit", division: "Finance", head: "Agus", employees: 10, status: "active" as const },
  { id: "DEPT-005", name: "Recruitment", division: "HR", head: "Fitri", employees: 8, status: "active" as const },
  { id: "DEPT-006", name: "Development", division: "IT", head: "Rudi", employees: 35, status: "active" as const },
  { id: "DEPT-007", name: "Infrastructure", division: "IT", head: "Yudi", employees: 20, status: "inactive" as const },
]

export default function DepartmentsPage() {
  const [search, setSearch] = useState("")

  const filtered = departments.filter((d) =>
    d.name.toLowerCase().includes(search.toLowerCase()) ||
    d.division.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Departments</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage company departments & units</p>
        </div>
        <Button className="cursor-pointer gap-2">
          <Plus className="h-4 w-4" />
          Add Department
        </Button>
      </div>

      <Separator />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm font-medium text-muted-foreground">Total Departments</CardTitle></CardHeader><CardContent><p className="text-3xl font-bold">{departments.length}</p></CardContent></Card>
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm font-medium text-muted-foreground">Active</CardTitle></CardHeader><CardContent><p className="text-3xl font-bold text-emerald-600">{departments.filter((d) => d.status === "active").length}</p></CardContent></Card>
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm font-medium text-muted-foreground">Total Employees</CardTitle></CardHeader><CardContent><p className="text-3xl font-bold">{departments.reduce((a, d) => a + d.employees, 0)}</p></CardContent></Card>
      </div>

      <div className="relative flex-1 max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search departments..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      <Card>
        <CardContent className="p-0">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-4 py-3">Department</th>
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-4 py-3">Division</th>
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-4 py-3">Head</th>
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-4 py-3">Employees</th>
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-4 py-3">Status</th>
                <th className="text-right text-xs font-medium text-muted-foreground uppercase tracking-wider px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((dept) => (
                <tr key={dept.id} className="border-b border-border/50 last:border-0 hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <Users className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">{dept.name}</p>
                        <p className="text-xs text-muted-foreground">{dept.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm">{dept.division}</td>
                  <td className="px-4 py-3 text-sm">{dept.head}</td>
                  <td className="px-4 py-3 text-sm">{dept.employees}</td>
                  <td className="px-4 py-3">
                    <span className="inline-flex h-5 items-center rounded-full px-2 text-xs font-medium bg-muted text-muted-foreground capitalize">dept.status</span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Button variant="ghost" size="icon" className="h-8 w-8 cursor-pointer"><Edit className="h-3.5 w-3.5" /></Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-red-500 hover:text-red-600 cursor-pointer"><Trash2 className="h-3.5 w-3.5" /></Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 cursor-pointer"><MoreHorizontal className="h-3.5 w-3.5" /></Button>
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
