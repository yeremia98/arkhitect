"use client"

import { Search, Download, Eye, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { cn } from "@/lib/utils"

const invoices = [
  { id: "INV-2024-001", customer: "Acme Corp", date: "Jun 1, 2026", amount: "$4,500.00", status: "Paid" as const },
  { id: "INV-2024-002", customer: "TechStart Inc", date: "Jun 5, 2026", amount: "$8,200.00", status: "Pending" as const },
  { id: "INV-2024-003", customer: "DesignLab Co", date: "Jun 10, 2026", amount: "$3,150.00", status: "Paid" as const },
  { id: "INV-2024-004", customer: "CloudNine Ltd", date: "Jun 14, 2026", amount: "$12,600.00", status: "Unpaid" as const },
  { id: "INV-2024-005", customer: "GreenField Inc", date: "Jun 18, 2026", amount: "$6,750.00", status: "Cancelled" as const },
  { id: "INV-2024-006", customer: "DataFlow Corp", date: "Jun 20, 2026", amount: "$9,300.00", status: "Pending" as const },
  { id: "INV-2024-007", customer: "WebCraft Agency", date: "Jun 22, 2026", amount: "$2,400.00", status: "Paid" as const },
  { id: "INV-2024-008", customer: "NexGen Solutions", date: "Jun 25, 2026", amount: "$15,800.00", status: "Unpaid" as const },
]

const statusColors = {
  Paid: "bg-green-500/10 text-green-600 border-green-500/20 dark:text-green-400",
  Unpaid: "bg-red-500/10 text-red-600 border-red-500/20 dark:text-red-400",
  Pending: "bg-orange-500/10 text-orange-600 border-orange-500/20 dark:text-orange-400",
  Cancelled: "bg-muted text-muted-foreground border-border",
}

export default function InvoiceListPage() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Invoices</h1>
        <Button>
          <FileText className="mr-1.5" /> Create Invoice
        </Button>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative max-w-sm flex-1">
          <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search invoices..." className="pl-8" />
        </div>
        <Button variant="outline">Filter</Button>
      </div>

      <Card>
        <CardContent className="px-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice #</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {invoices.map((inv) => (
                <TableRow key={inv.id}>
                  <TableCell className="font-medium">{inv.id}</TableCell>
                  <TableCell>{inv.customer}</TableCell>
                  <TableCell className="text-muted-foreground">{inv.date}</TableCell>
                  <TableCell>{inv.amount}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={cn(statusColors[inv.status])}>
                      {inv.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="icon-xs">
                        <Eye className="size-3.5" />
                      </Button>
                      <Button variant="ghost" size="icon-xs">
                        <Download className="size-3.5" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
