"use client"

import { useState } from "react"
import { Plus, Search, Building2, Edit, Trash2, Phone, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

const vendors = [
  { id: "VEN-001", name: "PT Baja Utama", contact: "Andi", phone: "021-5550100", email: "andi@bajautama.co.id", category: "Steel", status: "active" as const },
  { id: "VEN-002", name: "CV Kimia Sejahtera", contact: "Budi", phone: "021-5550101", email: "budi@kimiasejahtera.com", category: "Chemicals", status: "active" as const },
  { id: "VEN-003", name: "UD Elektrik Mandiri", contact: "Cici", phone: "0812-3456-7891", email: "cici@elektrikmandiri.com", category: "Electronics", status: "inactive" as const },
  { id: "VEN-004", name: "PT Logistik Nusantara", contact: "Dedi", phone: "021-5550102", email: "dedi@logistiknusantara.co.id", category: "Logistics", status: "active" as const },
]

export default function VendorsPage() {
  const [search, setSearch] = useState("")
  const filtered = vendors.filter((v) => v.name.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div><h1 className="text-2xl font-bold tracking-tight text-foreground">Vendors</h1><p className="text-sm text-muted-foreground mt-1">Supplier management</p></div>
        <Button className="cursor-pointer gap-2"><Plus className="h-4 w-4" /> Add Vendor</Button>
      </div>
      <Separator />
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search vendors..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>
      <Card><CardContent className="p-0">
        <table className="w-full">
          <thead><tr className="border-b border-border">
            <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-4 py-3">Vendor</th>
            <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-4 py-3">Contact</th>
            <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-4 py-3">Category</th>
            <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-4 py-3">Status</th>
            <th className="text-right text-xs font-medium text-muted-foreground uppercase tracking-wider px-4 py-3">Actions</th>
          </tr></thead>
          <tbody>{filtered.map((v) => (
            <tr key={v.id} className="border-b border-border/50 last:border-0 hover:bg-muted/30">
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary"><Building2 className="h-4 w-4" /></div>
                  <div><p className="text-sm font-medium">{v.name}</p><p className="text-xs text-muted-foreground">{v.id}</p></div>
                </div>
              </td>
              <td className="px-4 py-3">
                <div><p className="text-sm">{v.contact}</p><p className="text-xs text-muted-foreground flex items-center gap-1"><Mail className="h-3 w-3" /> {v.email}</p></div>
              </td>
              <td className="px-4 py-3 text-sm">{v.category}</td>
              <td className="px-4 py-3"><span className="inline-flex h-5 items-center rounded-full px-2 text-xs font-medium bg-muted text-muted-foreground capitalize">v.status</span></td>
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
