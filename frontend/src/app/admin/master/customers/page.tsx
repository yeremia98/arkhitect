"use client"

import { useState } from "react"
import { Plus, Search, Contact, Edit, Trash2, MoreHorizontal, Mail, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

const customers = [
  { id: "CUST-001", name: "PT Konstruksi Maju", email: "kontak@konstruksimaju.co.id", phone: "021-5550123", type: "Corporate", status: "active" as const },
  { id: "CUST-002", name: "CV Bangun Negeri", email: "info@bangunnegeri.co.id", phone: "021-5550124", type: "Corporate", status: "active" as const },
  { id: "CUST-003", name: "UD Sinar Jaya", email: "sinarjaya@gmail.com", phone: "0812-3456-7890", type: "Individual", status: "active" as const },
  { id: "CUST-004", name: "PT Alat Berat Tbk", email: "corsec@alatberat.co.id", phone: "021-5550125", type: "Corporate", status: "inactive" as const },
  { id: "CUST-005", name: "Toko Maju Bersama", email: "tokomaju@yahoo.com", phone: "0878-9012-3456", type: "Individual", status: "active" as const },
]

export default function CustomersPage() {
  const [search, setSearch] = useState("")
  const filtered = customers.filter((c) => c.name.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Customer List</h1>
          <p className="text-sm text-muted-foreground mt-1">View all customers</p>
        </div>
        <Button className="cursor-pointer gap-2"><Plus className="h-4 w-4" /> Add Customer</Button>
      </div>
      <Separator />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm font-medium text-muted-foreground">Total Customers</CardTitle></CardHeader><CardContent><p className="text-3xl font-bold">{customers.length}</p></CardContent></Card>
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm font-medium text-muted-foreground">Active</CardTitle></CardHeader><CardContent><p className="text-3xl font-bold text-emerald-600">{customers.filter((c) => c.status === "active").length}</p></CardContent></Card>
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm font-medium text-muted-foreground">Corporate</CardTitle></CardHeader><CardContent><p className="text-3xl font-bold">{customers.filter((c) => c.type === "Corporate").length}</p></CardContent></Card>
      </div>
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search customers..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>
      <Card>
        <CardContent className="p-0">
          <table className="w-full">
            <thead><tr className="border-b border-border">
              <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-4 py-3">Customer</th>
              <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-4 py-3">Contact</th>
              <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-4 py-3">Type</th>
              <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-4 py-3">Status</th>
              <th className="text-right text-xs font-medium text-muted-foreground uppercase tracking-wider px-4 py-3">Actions</th>
            </tr></thead>
            <tbody>{filtered.map((c) => (
              <tr key={c.id} className="border-b border-border/50 last:border-0 hover:bg-muted/30">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary"><Contact className="h-4 w-4" /></div>
                    <div><p className="text-sm font-medium">{c.name}</p><p className="text-xs text-muted-foreground">{c.id}</p></div>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-sm flex items-center gap-1.5"><Mail className="h-3 w-3 text-muted-foreground" /> {c.email}</span>
                    <span className="text-sm flex items-center gap-1.5"><Phone className="h-3 w-3 text-muted-foreground" /> {c.phone}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-sm">{c.type}</td>
                <td className="px-4 py-3"><span className="inline-flex h-5 items-center rounded-full px-2 text-xs font-medium bg-muted text-muted-foreground capitalize">c.status</span></td>
                <td className="px-4 py-3 text-right"><div className="flex justify-end gap-1">
                  <Button variant="ghost" size="icon" className="h-8 w-8 cursor-pointer"><Edit className="h-3.5 w-3.5" /></Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-red-500 hover:text-red-600 cursor-pointer"><Trash2 className="h-3.5 w-3.5" /></Button>
                </div></td>
              </tr>
            ))}</tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  )
}
