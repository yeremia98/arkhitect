"use client"

import { Receipt, Download, CreditCard } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

const bills = [
  { id: "INV-2026-001", date: "2026-06-01", amount: 12500, plan: "Enterprise", status: "Paid" as const },
  { id: "INV-2026-002", date: "2026-05-01", amount: 12500, plan: "Enterprise", status: "Paid" as const },
  { id: "INV-2026-003", date: "2026-04-01", amount: 9500, plan: "Professional", status: "Paid" as const },
  { id: "INV-2026-004", date: "2026-03-01", amount: 9500, plan: "Professional", status: "Overdue" as const },
  { id: "INV-2026-005", date: "2026-02-01", amount: 9500, plan: "Professional", status: "Paid" as const },
]

const statusVariant = { Paid: "default" as const, Overdue: "destructive" as const, Pending: "secondary" as const }

export default function BillingPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Billing</h1>
        <p className="text-sm text-muted-foreground mt-1">Manage your subscription billing and invoices.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="flex flex-col items-center justify-center p-6 text-center">
            <CreditCard className="mb-2 size-8 text-primary" />
            <p className="text-sm text-muted-foreground">Current Plan</p>
            <p className="text-lg font-semibold">Enterprise</p>
            <Badge className="mt-1">$12,500/mo</Badge>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex flex-col items-center justify-center p-6 text-center">
            <Receipt className="mb-2 size-8 text-primary" />
            <p className="text-sm text-muted-foreground">Total Invoices</p>
            <p className="text-lg font-semibold">24</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex flex-col items-center justify-center p-6 text-center">
            <Download className="mb-2 size-8 text-primary" />
            <p className="text-sm text-muted-foreground">Next Payment</p>
            <p className="text-lg font-semibold">Jul 1, 2026</p>
          </CardContent>
        </Card>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Invoice History</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Plan</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="w-20">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {bills.map((b) => (
                <TableRow key={b.id}>
                  <TableCell className="font-medium">{b.id}</TableCell>
                  <TableCell>{b.date}</TableCell>
                  <TableCell>{b.plan}</TableCell>
                  <TableCell>${b.amount.toLocaleString()}</TableCell>
                  <TableCell><Badge variant={statusVariant[b.status]}>{b.status}</Badge></TableCell>
                  <TableCell><Button variant="ghost" size="icon-xs"><Download className="size-3.5" /></Button></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
