"use client"

import Link from "next/link"
import { ArrowLeft, Gift, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const promos = [
  { name: "Buy 1 Get 1 Free", period: "Jul 2026", status: "Active" },
  { name: "Bundle Deal - Pump + Seal Kit", period: "Aug 2026", status: "Upcoming" },
  { name: "Clearance 30% Off", period: "May 2026", status: "Expired" },
]

export default function PromosPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="cursor-pointer">
            <Link href="/admin/master/products/pricing"><ArrowLeft className="h-4 w-4" /></Link>
          </Button>
          <div><h1 className="text-2xl font-bold tracking-tight text-foreground">Promo Packages</h1><p className="text-sm text-muted-foreground mt-1">Bundle & promo pricing</p></div>
        </div>
        <Button className="cursor-pointer gap-2"><Plus className="h-4 w-4" /> Create Promo</Button>
      </div>
      {promos.map((p) => (
        <Card key={p.name}>
          <CardHeader><CardTitle className="flex items-center gap-2 text-base"><Gift className="h-4 w-4 text-rose-500" /> {p.name}</CardTitle></CardHeader>
          <CardContent><p className="text-sm text-muted-foreground">Period: {p.period} &middot; Status: {p.status}</p></CardContent>
        </Card>
      ))}
    </div>
  )
}
