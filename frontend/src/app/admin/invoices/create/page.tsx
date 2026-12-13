"use client"

import { Plus, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"

export default function CreateInvoicePage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Create Invoice</h1>

      <Card>
        <CardHeader>
          <CardTitle>Billing From</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label>Company Name</Label>
            <Input defaultValue="AdminKit" />
          </div>
          <div className="space-y-2">
            <Label>Email</Label>
            <Input defaultValue="billing@adminkit.dev" />
          </div>
          <div className="space-y-2 sm:col-span-2">
            <Label>Address</Label>
            <Textarea defaultValue="123 Business Ave, Suite 400, San Francisco, CA 94105" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Billing To</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label>Name</Label>
            <Input placeholder="Client name" />
          </div>
          <div className="space-y-2">
            <Label>Company Name</Label>
            <Input placeholder="Company name" />
          </div>
          <div className="space-y-2">
            <Label>Email</Label>
            <Input type="email" placeholder="client@example.com" />
          </div>
          <div className="space-y-2">
            <Label>Address</Label>
            <Textarea placeholder="Client address" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Invoice Items</CardTitle>
            <Button variant="outline" size="sm">
              <Plus className="mr-1.5" /> Add Item
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex flex-wrap items-end gap-2">
                <div className="flex-1 space-y-2 min-w-[200px]">
                  <Label>Description</Label>
                  <Input placeholder="Item description" />
                </div>
                <div className="w-20 space-y-2">
                  <Label>Qty</Label>
                  <Input type="number" defaultValue={1} />
                </div>
                <div className="w-24 space-y-2">
                  <Label>Rate</Label>
                  <Input type="number" placeholder="0.00" />
                </div>
                <div className="w-24 space-y-2">
                  <Label>Amount</Label>
                  <Input value="$0.00" readOnly className="bg-muted" />
                </div>
                <Button variant="ghost" size="icon" className="mb-0.5">
                  <Trash2 className="size-4 text-muted-foreground" />
                </Button>
              </div>
            ))}
          </div>

          <Separator className="my-4" />

          <div className="ml-auto w-full max-w-xs space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span>$0.00</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Tax (10%)</span>
              <span>$0.00</span>
            </div>
            <Separator />
            <div className="flex justify-between text-base font-semibold">
              <span>Total</span>
              <span>$0.00</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Notes</CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea placeholder="Additional notes for the client..." />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Terms</CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea placeholder="Payment terms and conditions..." />
          </CardContent>
        </Card>
      </div>

      <div className="flex justify-end">
        <Button size="lg" className="px-8">
          Create Invoice
        </Button>
      </div>
    </div>
  )
}
