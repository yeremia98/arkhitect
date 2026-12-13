"use client"

import { useState } from "react"
import { ArrowLeft, Plus, Percent, Edit, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

const discounts = [
  { id: "DISC-001", name: "Early Payment", type: "Percentage", value: "5%", minQty: 0, status: "active" as const },
  { id: "DISC-002", name: "Bulk Order", type: "Percentage", value: "10%", minQty: 100, status: "active" as const },
  { id: "DISC-003", name: "Loyalty Discount", type: "Fixed", value: "Rp 500.000", minQty: 0, status: "inactive" as const },
]

export default function DiscountsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="cursor-pointer">
            <Link href="/admin/master/products/pricing"><ArrowLeft className="h-4 w-4" /></Link>
          </Button>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground">Discount Rules</h1>
            <p className="text-sm text-muted-foreground mt-1">Discount configuration</p>
          </div>
        </div>
        <Button className="cursor-pointer gap-2"><Plus className="h-4 w-4" /> Add Rule</Button>
      </div>
      <Card><CardContent className="p-0">
        <table className="w-full">
          <thead><tr className="border-b border-border">
            <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-4 py-3">Rule</th>
            <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-4 py-3">Type</th>
            <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-4 py-3">Value</th>
            <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-4 py-3">Min. Qty</th>
            <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-4 py-3">Status</th>
            <th className="text-right text-xs font-medium text-muted-foreground uppercase tracking-wider px-4 py-3">Actions</th>
          </tr></thead>
          <tbody>{discounts.map((d) => (
            <tr key={d.id} className="border-b border-border/50 last:border-0 hover:bg-muted/30">
              <td className="px-4 py-3"><div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-500"><Percent className="h-4 w-4" /></div>
                <div><p className="text-sm font-medium">{d.name}</p><p className="text-xs text-muted-foreground">{d.id}</p></div>
              </div></td>
              <td className="px-4 py-3 text-sm">{d.type}</td>
              <td className="px-4 py-3 text-sm font-medium">{d.value}</td>
              <td className="px-4 py-3 text-sm">{d.minQty || "-"}</td>
              <td className="px-4 py-3"><Badge variant={d.status === "active" ? "secondary" : "secondary"} className="capitalize">{d.status}</Badge></td>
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
