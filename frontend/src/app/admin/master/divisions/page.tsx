"use client"

import { useState } from "react"
import { Plus, Search, Building2, Edit, Trash2, MoreHorizontal } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

const divisions = [
  { id: "DIV-001", name: "Operational Division", head: "Budi Santoso", employees: 145, status: "active" as const, budget: "Rp 120M" },
  { id: "DIV-002", name: "Finance Division", head: "Siti Rahma", employees: 32, status: "active" as const, budget: "Rp 45M" },
  { id: "DIV-003", name: "Human Resources", head: "Ahmad Fauzi", employees: 28, status: "active" as const, budget: "Rp 30M" },
  { id: "DIV-004", name: "IT Division", head: "Dian Permata", employees: 55, status: "active" as const, budget: "Rp 80M" },
  { id: "DIV-005", name: "Marketing Division", head: "Rina Wijaya", employees: 40, status: "active" as const, budget: "Rp 60M" },
  { id: "DIV-006", name: "Legal & Compliance", head: "Hendra Gunawan", employees: 12, status: "inactive" as const, budget: "Rp 18M" },
]

export default function DivisionsPage() {
  const [search, setSearch] = useState("")

  const filtered = divisions.filter((d) =>
    d.name.toLowerCase().includes(search.toLowerCase()) ||
    d.head.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Divisions</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage company divisions & directorates</p>
        </div>
        <Button className="cursor-pointer gap-2">
          <Plus className="h-4 w-4" />
          Add Division
        </Button>
      </div>

      <Separator />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Divisions</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{divisions.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Active</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-emerald-600">{divisions.filter((d) => d.status === "active").length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Employees</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{divisions.reduce((a, d) => a + d.employees, 0).toLocaleString()}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Budget</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">Rp 353M</p>
          </CardContent>
        </Card>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search divisions..."
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <Card>
        <CardContent className="p-0">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-4 py-3">Division</th>
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-4 py-3">Head</th>
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-4 py-3">Employees</th>
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-4 py-3">Budget</th>
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-4 py-3">Status</th>
                <th className="text-right text-xs font-medium text-muted-foreground uppercase tracking-wider px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((div) => (
                <tr key={div.id} className="border-b border-border/50 last:border-0 hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <Building2 className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">{div.name}</p>
                        <p className="text-xs text-muted-foreground">{div.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm">{div.head}</td>
                  <td className="px-4 py-3 text-sm">{div.employees}</td>
                  <td className="px-4 py-3 text-sm font-medium">{div.budget}</td>
                  <td className="px-4 py-3">
                    <span className="inline-flex h-5 items-center rounded-full px-2 text-xs font-medium bg-muted text-muted-foreground capitalize">div.status</span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Button variant="ghost" size="icon" className="h-8 w-8 cursor-pointer">
                        <Edit className="h-3.5 w-3.5" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-red-500 hover:text-red-600 cursor-pointer">
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 cursor-pointer">
                        <MoreHorizontal className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-sm text-muted-foreground">No divisions found</td>
                </tr>
              )}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  )
}
