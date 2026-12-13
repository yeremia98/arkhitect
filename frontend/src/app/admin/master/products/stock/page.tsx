"use client"

import { useState } from "react"
import { ArrowLeft, Package, Search, AlertTriangle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

const stock = [
  { name: "Hydraulic Pump A200", warehouse: "Main Warehouse", current: 45, min: 10, max: 100 },
  { name: "Steel Plate 10mm", warehouse: "Main Warehouse", current: 200, min: 50, max: 500 },
  { name: "Conveyor Belt X-100", warehouse: "Warehouse 2", current: 8, min: 5, max: 30 },
  { name: "Industrial Seal Kit", warehouse: "Warehouse 2", current: 0, min: 20, max: 100 },
  { name: "Lubricant Oil 5L", warehouse: "Main Warehouse", current: 500, min: 100, max: 1000 },
]

export default function StockPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" className="cursor-pointer">
          <Link href="/admin/master/products"><ArrowLeft className="h-4 w-4" /></Link>
        </Button>
        <div><h1 className="text-2xl font-bold tracking-tight text-foreground">Stock Management</h1><p className="text-sm text-muted-foreground mt-1">Inventory tracking</p></div>
      </div>
      <Card><CardContent className="p-0">
        <table className="w-full">
          <thead><tr className="border-b border-border">
            <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-4 py-3">Product</th>
            <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-4 py-3">Warehouse</th>
            <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-4 py-3">Current</th>
            <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-4 py-3">Min</th>
            <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-4 py-3">Max</th>
            <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-4 py-3">Status</th>
          </tr></thead>
          <tbody>{stock.map((s) => {
            const lowStock = s.current <= s.min
            const outOfStock = s.current === 0
            return (
              <tr key={s.name} className="border-b border-border/50 last:border-0 hover:bg-muted/30">
                <td className="px-4 py-3"><div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary"><Package className="h-4 w-4" /></div>
                  <span className="text-sm font-medium">{s.name}</span>
                </div></td>
                <td className="px-4 py-3 text-sm">{s.warehouse}</td>
                <td className="px-4 py-3 text-sm font-medium">{s.current}</td>
                <td className="px-4 py-3 text-sm">{s.min}</td>
                <td className="px-4 py-3 text-sm">{s.max}</td>
                <td className="px-4 py-3">{outOfStock ? <Badge variant="default">Out of Stock</Badge> : lowStock ? <Badge variant="default"><AlertTriangle className="h-3 w-3 mr-1" /> Low Stock</Badge> : <Badge >In Stock</Badge>}</td>
              </tr>
            )
          })}</tbody>
        </table>
      </CardContent></Card>
    </div>
  )
}
