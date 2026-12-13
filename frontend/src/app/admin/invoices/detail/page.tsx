"use client"

import { Printer, Download, Send, Building2, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { useToast } from "@/contexts/toast-context"
import { useConfirm } from "@/components/ui/confirm-dialog"

const lineItems = [
  { description: "UI/UX Design Services - Monthly Retainer", qty: 1, rate: 3500, amount: 3500 },
  { description: "Frontend Development - 40 hours", qty: 40, rate: 95, amount: 3800 },
  { description: "API Integration Services", qty: 1, rate: 2000, amount: 2000 },
  { description: "Database Optimization", qty: 1, rate: 1200, amount: 1200 },
  { description: "Cloud Hosting - Monthly", qty: 1, rate: 250, amount: 250 },
]

const subtotal = lineItems.reduce((sum, item) => sum + item.amount, 0)
const tax = subtotal * 0.1
const total = subtotal + tax

export default function InvoiceDetailPage() {
  const { toast } = useToast()
  const { confirm } = useConfirm()

  function handlePrint() {
    window.print()
  }

  async function handleSend() {
    const ok = await confirm({
      title: "Send Invoice",
      description: "Send invoice INV-2024-001 to sarah@acmecorp.com?",
      variant: "info",
      confirmLabel: "Send",
    })
    if (ok) {
      toast({ type: "success", title: "Invoice sent", description: "Invoice has been sent to the client." })
    }
  }

  function handleDownload() {
    toast({ type: "info", title: "Download started", description: "Your invoice PDF is being generated." })
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 print:hidden">
        <h1 className="text-2xl font-semibold">Invoice #INV-2024-001</h1>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="bg-green-500/10 text-green-600 border-green-500/20 dark:text-green-400">
            <CheckCircle2 className="mr-1 size-3" /> Paid
          </Badge>
          <Button variant="outline" size="sm" onClick={handlePrint}>
            <Printer className="mr-1.5" /> Print
          </Button>
          <Button variant="outline" size="sm" onClick={handleDownload}>
            <Download className="mr-1.5" /> Download
          </Button>
          <Button size="sm" onClick={handleSend}>
            <Send className="mr-1.5" /> Send
          </Button>
        </div>
      </div>

      <Card className="print:shadow-none print:border-none">
        <CardContent className="p-6">
          <div className="flex flex-wrap justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
                  <Building2 className="size-5 text-primary" />
                </div>
                <span className="text-lg font-semibold">AdminKit</span>
              </div>
              <div className="mt-4 text-sm text-muted-foreground">
                <p>123 Business Ave, Suite 400</p>
                <p>San Francisco, CA 94105</p>
                <p>billing@adminkit.dev</p>
              </div>
            </div>
            <div className="text-right">
              <h3 className="text-sm font-medium">Bill To:</h3>
              <div className="mt-1 text-sm text-muted-foreground">
                <p>Acme Corporation</p>
                <p>Attn: Sarah Johnson</p>
                <p>456 Market Street</p>
                <p>New York, NY 10001</p>
                <p>sarah@acmecorp.com</p>
              </div>
            </div>
          </div>

          <Separator className="my-6" />

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div>
              <p className="text-xs text-muted-foreground">Invoice #</p>
              <p className="text-sm font-medium">INV-2024-001</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Issue Date</p>
              <p className="text-sm font-medium">June 1, 2026</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Due Date</p>
              <p className="text-sm font-medium">June 30, 2026</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Amount Due</p>
              <p className="text-sm font-semibold text-primary">${total.toFixed(2)}</p>
            </div>
          </div>

          <Table className="mt-6">
            <TableHeader>
              <TableRow>
                <TableHead className="w-[50%]">Description</TableHead>
                <TableHead className="text-right">Qty</TableHead>
                <TableHead className="text-right">Rate</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {lineItems.map((item, i) => (
                <TableRow key={i}>
                  <TableCell>{item.description}</TableCell>
                  <TableCell className="text-right">{item.qty}</TableCell>
                  <TableCell className="text-right">${item.rate.toFixed(2)}</TableCell>
                  <TableCell className="text-right">${item.amount.toFixed(2)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          <div className="ml-auto mt-4 w-full max-w-xs space-y-1">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Tax (10%)</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <Separator />
            <div className="flex justify-between text-base font-semibold">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <style jsx global>{`
        @media print {
          body { background: white; }
          @page { margin: 1.5cm; }
        }
      `}</style>
    </div>
  )
}
