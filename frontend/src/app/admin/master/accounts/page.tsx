"use client"

import { useState } from "react"
import { Plus, Search, BookOpen, Edit, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

const accounts = [
  { code: "1-1000", name: "Cash & Bank", type: "Asset", balance: "Rp 2.5M", status: "active" as const },
  { code: "1-2000", name: "Accounts Receivable", type: "Asset", balance: "Rp 1.8M", status: "active" as const },
  { code: "2-1000", name: "Accounts Payable", type: "Liability", balance: "Rp 900K", status: "active" as const },
  { code: "3-1000", name: "Share Capital", type: "Equity", balance: "Rp 5.0M", status: "active" as const },
  { code: "4-1000", name: "Revenue", type: "Income", balance: "Rp 12.0M", status: "active" as const },
  { code: "5-1000", name: "Operational Expense", type: "Expense", balance: "Rp 8.5M", status: "active" as const },
]

export default function AccountsPage() {
  const [search, setSearch] = useState("")
  const filtered = accounts.filter((a) => a.name.toLowerCase().includes(search.toLowerCase()) || a.code.includes(search))

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div><h1 className="text-2xl font-bold tracking-tight text-foreground">Chart of Accounts</h1><p className="text-sm text-muted-foreground mt-1">Account listing</p></div>
        <Button className="cursor-pointer gap-2"><Plus className="h-4 w-4" /> Add Account</Button>
      </div>
      <Separator />
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search accounts..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>
      <Card><CardContent className="p-0">
        <table className="w-full">
          <thead><tr className="border-b border-border">
            <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-4 py-3">Code</th>
            <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-4 py-3">Account</th>
            <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-4 py-3">Type</th>
            <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-4 py-3">Balance</th>
            <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-4 py-3">Status</th>
            <th className="text-right text-xs font-medium text-muted-foreground uppercase tracking-wider px-4 py-3">Actions</th>
          </tr></thead>
          <tbody>{filtered.map((a) => (
            <tr key={a.code} className="border-b border-border/50 last:border-0 hover:bg-muted/30">
              <td className="px-4 py-3 text-sm font-mono">{a.code}</td>
              <td className="px-4 py-3"><div className="flex items-center gap-3"><div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary"><BookOpen className="h-4 w-4" /></div><span className="text-sm font-medium">{a.name}</span></div></td>
              <td className="px-4 py-3 text-sm">{a.type}</td>
              <td className="px-4 py-3 text-sm font-medium">{a.balance}</td>
              <td className="px-4 py-3"><span className="inline-flex h-5 items-center rounded-full px-2 text-xs font-medium bg-muted text-muted-foreground capitalize">a.status</span></td>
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
