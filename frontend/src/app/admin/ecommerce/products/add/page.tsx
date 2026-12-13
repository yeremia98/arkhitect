"use client"

import { useState } from "react"
import { Save, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export default function AddProductPage() {
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Add Product</h1>
        <p className="text-sm text-muted-foreground mt-1">Create a new product in your catalog.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Product Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Product Name</Label>
              <Input placeholder="Enter product name" />
            </div>
            <div className="space-y-2">
              <Label>Category</Label>
              <select className="flex h-9 w-full rounded-lg border border-input bg-background px-3 py-1 text-sm">
                <option>Electronics</option>
                <option>Wearables</option>
                <option>Apparel</option>
                <option>Accessories</option>
                <option>Home</option>
                <option>Fitness</option>
              </select>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-2">
              <Label>Price</Label>
              <Input type="number" placeholder="0.00" step={0.01} />
            </div>
            <div className="space-y-2">
              <Label>Stock</Label>
              <Input type="number" placeholder="0" />
            </div>
            <div className="space-y-2">
              <Label>SKU</Label>
              <Input placeholder="SKU-001" />
            </div>
          </div>
          <div className="space-y-2">
            <Label>Description</Label>
            <Textarea placeholder="Product description..." rows={4} />
          </div>
          <div className="flex gap-2">
            <Button onClick={handleSave}>{saved ? "Saved!" : "Save Product"} <Save className="ml-1.5 size-4" /></Button>
            <Button variant="outline">Cancel</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
