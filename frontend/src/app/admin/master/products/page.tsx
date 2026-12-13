"use client"

import { useState } from "react"
import { Plus, Search, Package, Edit, Trash2, MoreHorizontal } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

const products = [
  { id: "PRD-001", name: "Hydraulic Pump A200", category: "Spare Parts", price: "Rp 12.500.000", stock: 45, status: "active" as const },
  { id: "PRD-002", name: "Steel Plate 10mm", category: "Raw Materials", price: "Rp 850.000", stock: 200, status: "active" as const },
  { id: "PRD-003", name: "Conveyor Belt X-100", category: "Finished Goods", price: "Rp 45.000.000", stock: 12, status: "active" as const },
  { id: "PRD-004", name: "Industrial Seal Kit", category: "Spare Parts", price: "Rp 2.300.000", stock: 0, status: "inactive" as const },
  { id: "PRD-005", name: "Lubricant Oil 5L", category: "Chemicals", price: "Rp 180.000", stock: 500, status: "active" as const },
]

export default function ProductsPage() {
  const [search, setSearch] = useState("")
  const filtered = products.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Product Items</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage product inventory</p>
        </div>
        <Button className="cursor-pointer gap-2"><Plus className="h-4 w-4" /> Add Product</Button>
      </div>
      <Separator />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm font-medium text-muted-foreground">Total Products</CardTitle></CardHeader><CardContent><p className="text-3xl font-bold">{products.length}</p></CardContent></Card>
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm font-medium text-muted-foreground">Active Items</CardTitle></CardHeader><CardContent><p className="text-3xl font-bold text-emerald-600">{products.filter((p) => p.status === "active").length}</p></CardContent></Card>
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm font-medium text-muted-foreground">Total Stock</CardTitle></CardHeader><CardContent><p className="text-3xl font-bold">{products.reduce((a, p) => a + p.stock, 0).toLocaleString()}</p></CardContent></Card>
      </div>
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search products..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>
      <Card>
        <CardContent className="p-0">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-4 py-3">Product</th>
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-4 py-3">Category</th>
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-4 py-3">Price</th>
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-4 py-3">Stock</th>
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-4 py-3">Status</th>
                <th className="text-right text-xs font-medium text-muted-foreground uppercase tracking-wider px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p.id} className="border-b border-border/50 last:border-0 hover:bg-muted/30">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary"><Package className="h-4 w-4" /></div>
                      <div><p className="text-sm font-medium">{p.name}</p><p className="text-xs text-muted-foreground">{p.id}</p></div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm">{p.category}</td>
                  <td className="px-4 py-3 text-sm font-medium">{p.price}</td>
                  <td className="px-4 py-3">
                    <span className={p.stock === 0 ? "text-red-500 font-medium" : ""}>{p.stock}</span>
                  </td>
                  <td className="px-4 py-3"><span className="inline-flex h-5 items-center rounded-full px-2 text-xs font-medium bg-muted text-muted-foreground capitalize">p.status</span></td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex justify-end gap-1">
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
