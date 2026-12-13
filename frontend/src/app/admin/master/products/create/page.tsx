"use client"

import { ArrowLeft, Save, Package } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import Link from "next/link"

export default function CreateProductPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" className="cursor-pointer">
          <Link href="/admin/master/products"><ArrowLeft className="h-4 w-4" /></Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Add Product</h1>
          <p className="text-sm text-muted-foreground mt-1">Register new product</p>
        </div>
      </div>
      <Separator />
      <Card className="max-w-2xl">
        <CardHeader><CardTitle className="flex items-center gap-2"><Package className="h-5 w-5 text-primary" /> Product Information</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2"><Label>Product Name</Label><Input placeholder="e.g. Hydraulic Pump A200" /></div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2"><Label>Category</Label><Input placeholder="e.g. Spare Parts" /></div>
            <div className="space-y-2"><Label>Price</Label><Input placeholder="e.g. 12500000" /></div>
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <Link href="/admin/master/products" className="inline-flex h-8 items-center justify-center rounded-lg border border-border bg-background px-2.5 text-sm font-medium hover:bg-muted">Cancel</Link>
            <Button className="cursor-pointer gap-2"><Save className="h-4 w-4" /> Save Product</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
