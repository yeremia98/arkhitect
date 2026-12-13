"use client"

import Link from "next/link"
import { ArrowLeft, DollarSign } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function PriceListPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" className="cursor-pointer">
          <Link href="/admin/master/products/pricing"><ArrowLeft className="h-4 w-4" /></Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Price List</h1>
          <p className="text-sm text-muted-foreground mt-1">Standard pricing</p>
        </div>
      </div>
      <Card>
        <CardHeader><CardTitle className="flex items-center gap-2"><DollarSign className="h-5 w-5 text-emerald-500" /> Price List</CardTitle></CardHeader>
        <CardContent><p className="text-sm text-muted-foreground">Configure standard product prices. Back to <Link href="/admin/master/products/pricing" className="text-primary hover:underline">Pricing</Link>.</p></CardContent>
      </Card>
    </div>
  )
}
