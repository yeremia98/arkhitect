"use client"

import { ArrowLeft, Printer, Download } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function SingleTransactionPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin/ecommerce/transactions" className="inline-flex size-9 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground"><ArrowLeft className="size-4" /></Link>
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Transaction Details</h1>
          <p className="text-sm text-muted-foreground mt-1">TXN-001</p>
        </div>
      </div>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Order #1234</CardTitle>
          <div className="flex gap-1">
            <Button variant="outline" size="sm"><Printer className="mr-1.5 size-4" /> Print</Button>
            <Button variant="outline" size="sm"><Download className="mr-1.5 size-4" /> PDF</Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div><p className="text-sm text-muted-foreground">Transaction ID</p><p className="font-medium">TXN-001</p></div>
            <div><p className="text-sm text-muted-foreground">Date</p><p className="font-medium">June 1, 2026</p></div>
            <div><p className="text-sm text-muted-foreground">Amount</p><p className="text-lg font-semibold">$299.99</p></div>
            <div><p className="text-sm text-muted-foreground">Status</p><Badge>Completed</Badge></div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <h3 className="text-sm font-medium">Customer Details</h3>
              <div className="rounded-lg bg-muted p-4 text-sm space-y-1">
                <p>John Doe</p>
                <p className="text-muted-foreground">john@example.com</p>
                <p className="text-muted-foreground">+1 (555) 123-4567</p>
              </div>
            </div>
            <div className="space-y-2">
              <h3 className="text-sm font-medium">Payment Method</h3>
              <div className="rounded-lg bg-muted p-4 text-sm space-y-1">
                <p>Credit Card</p>
                <p className="text-muted-foreground">**** **** **** 4242</p>
                <p className="text-muted-foreground">Expires 12/28</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
