"use client"

import { useState } from "react"
import { Plus, Search, FolderTree, Edit, Trash2, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

const categories = [
  { id: "CAT-001", name: "Raw Materials", parent: "-", products: 45, status: "active" as const },
  { id: "CAT-002", name: "Finished Goods", parent: "-", products: 120, status: "active" as const },
  { id: "CAT-003", name: "Spare Parts", parent: "-", products: 230, status: "active" as const },
  { id: "CAT-004", name: "Packaging", parent: "CAT-001", products: 18, status: "active" as const },
  { id: "CAT-005", name: "Chemicals", parent: "CAT-001", products: 27, status: "inactive" as const },
  { id: "CAT-006", name: "Electronics", parent: "CAT-002", products: 56, status: "active" as const },
]

export default function CategoriesPage() {
  const [search, setSearch] = useState("")
  const filtered = categories.filter((c) => c.name.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Categories</h1>
          <p className="text-sm text-muted-foreground mt-1">Product categories & hierarchy</p>
        </div>
        <Button className="cursor-pointer gap-2"><Plus className="h-4 w-4" /> Add Category</Button>
      </div>
      <Separator />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm font-medium text-muted-foreground">Total Categories</CardTitle></CardHeader><CardContent><p className="text-3xl font-bold">{categories.length}</p></CardContent></Card>
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm font-medium text-muted-foreground">Active</CardTitle></CardHeader><CardContent><p className="text-3xl font-bold text-emerald-600">{categories.filter((c) => c.status === "active").length}</p></CardContent></Card>
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm font-medium text-muted-foreground">Total Products</CardTitle></CardHeader><CardContent><p className="text-3xl font-bold">{categories.reduce((a, c) => a + c.products, 0)}</p></CardContent></Card>
      </div>
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search categories..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>
      <Card>
        <CardContent className="p-0">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-4 py-3">Category</th>
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-4 py-3">Parent</th>
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-4 py-3">Products</th>
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-4 py-3">Status</th>
                <th className="text-right text-xs font-medium text-muted-foreground uppercase tracking-wider px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => (
                <tr key={c.id} className="border-b border-border/50 last:border-0 hover:bg-muted/30">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary"><FolderTree className="h-4 w-4" /></div>
                      <div><p className="text-sm font-medium">{c.name}</p><p className="text-xs text-muted-foreground">{c.id}</p></div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm">{c.parent}</td>
                  <td className="px-4 py-3 text-sm">{c.products}</td>
                  <td className="px-4 py-3"><span className="inline-flex h-5 items-center rounded-full px-2 text-xs font-medium bg-muted text-muted-foreground capitalize">c.status</span></td>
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
