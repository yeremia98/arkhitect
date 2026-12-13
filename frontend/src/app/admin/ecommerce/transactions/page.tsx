"use client"

import { ArrowLeftRight, Search } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

const transactions = [
  { id: "TXN-001", date: "2026-06-01", description: "Order #1234", amount: 299.99, status: "Completed" as const, method: "Credit Card" },
  { id: "TXN-002", date: "2026-06-01", description: "Subscription Renewal", amount: 49.99, status: "Completed" as const, method: "PayPal" },
  { id: "TXN-003", date: "2026-06-02", description: "Refund - Order #1198", amount: -89.99, status: "Refunded" as const, method: "Credit Card" },
  { id: "TXN-004", date: "2026-06-02", description: "Order #1235", amount: 159.99, status: "Completed" as const, method: "Credit Card" },
  { id: "TXN-005", date: "2026-06-03", description: "Order #1236", amount: 549.99, status: "Pending" as const, method: "Bank Transfer" },
  { id: "TXN-006", date: "2026-06-03", description: "Withdrawal", amount: -1000.00, status: "Completed" as const, method: "Bank Transfer" },
  { id: "TXN-007", date: "2026-06-04", description: "Order #1237", amount: 89.99, status: "Failed" as const, method: "Credit Card" },
]

const statusVariant = { Completed: "default" as const, Pending: "secondary" as const, Refunded: "outline" as const, Failed: "destructive" as const }

export default function TransactionsPage() {
  const [search, setSearch] = useState("")
  const filtered = transactions.filter((t) => t.description.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Transactions</h1>
        <p className="text-sm text-muted-foreground mt-1">View all financial transactions across your platform.</p>
      </div>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>All Transactions ({filtered.length})</CardTitle>
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Method</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((t) => (
                <TableRow key={t.id}>
                  <TableCell className="text-xs font-medium text-muted-foreground">{t.id}</TableCell>
                  <TableCell>{t.date}</TableCell>
                  <TableCell>{t.description}</TableCell>
                  <TableCell>{t.method}</TableCell>
                  <TableCell className={t.amount < 0 ? "text-red-500 dark:text-red-400" : "font-medium"}>${Math.abs(t.amount).toFixed(2)}</TableCell>
                  <TableCell><Badge variant={statusVariant[t.status]}>{t.status}</Badge></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
