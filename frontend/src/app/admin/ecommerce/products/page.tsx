"use client"

import { Search, Plus, Package, Eye, Edit, Trash2 } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

const products = [
  { id: "PRD-001", name: "Wireless Headphones Pro", category: "Electronics", price: 199.99, stock: 342, status: "Active" as const },
  { id: "PRD-002", name: "Smart Fitness Watch", category: "Wearables", price: 299.99, stock: 128, status: "Active" as const },
  { id: "PRD-003", name: "Organic Cotton T-Shirt", category: "Apparel", price: 34.99, stock: 0, status: "Inactive" as const },
  { id: "PRD-004", name: "Bluetooth Speaker Mini", category: "Electronics", price: 49.99, stock: 215, status: "Active" as const },
  { id: "PRD-005", name: "Leather Wallet", category: "Accessories", price: 79.99, stock: 89, status: "Active" as const },
  { id: "PRD-006", name: "Yoga Mat Premium", category: "Fitness", price: 59.99, stock: 56, status: "Draft" as const },
  { id: "PRD-007", name: "Stainless Steel Bottle", category: "Home", price: 24.99, stock: 450, status: "Active" as const },
  { id: "PRD-008", name: "Coffee Maker Deluxe", category: "Home", price: 129.99, stock: 34, status: "Active" as const },
]

const statusVariant = { Active: "default" as const, Inactive: "secondary" as const, Draft: "outline" as const }

export default function ProductsPage() {
  const [search, setSearch] = useState("")
  const filtered = products.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Products</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage your product catalog inventory.</p>
        </div>
        <Button><Plus className="mr-1.5 size-4" /> Add Product</Button>
      </div>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>All Products ({filtered.length})</CardTitle>
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search products..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Product Name</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Stock</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="w-24">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((p) => (
                <TableRow key={p.id}>
                  <TableCell className="text-xs font-medium text-muted-foreground">{p.id}</TableCell>
                  <TableCell className="font-medium">{p.name}</TableCell>
                  <TableCell>{p.category}</TableCell>
                  <TableCell>${p.price.toFixed(2)}</TableCell>
                  <TableCell>{p.stock}</TableCell>
                  <TableCell><Badge variant={statusVariant[p.status]}>{p.status}</Badge></TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      <Button variant="ghost" size="icon-xs"><Eye className="size-3.5" /></Button>
                      <Button variant="ghost" size="icon-xs"><Edit className="size-3.5" /></Button>
                      <Button variant="ghost" size="icon-xs"><Trash2 className="size-3.5 text-red-500 dark:text-red-400" /></Button>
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
