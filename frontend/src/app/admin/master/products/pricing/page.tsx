"use client"

import Link from "next/link"
import { ArrowLeft, DollarSign, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const sections = [
  { label: "Price List", href: "/admin/master/products/pricing/list", desc: "Standard pricing" },
  { label: "Discount Rules", href: "/admin/master/products/pricing/discounts", desc: "Discount configuration" },
  { label: "Promo Packages", href: "/admin/master/products/pricing/promos", desc: "Bundle & promo pricing" },
  { label: "Tax Settings", href: "/admin/master/products/pricing/taxes", desc: "Tax rate configuration" },
]

export default function PricingPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" className="cursor-pointer">
          <Link href="/admin/master/products"><ArrowLeft className="h-4 w-4" /></Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Pricing</h1>
          <p className="text-sm text-muted-foreground mt-1">Price management</p>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {sections.map((s) => (
          <Link key={s.href} href={s.href}>
            <Card className="hover:border-primary/50 transition-colors cursor-pointer group h-full">
              <CardHeader>
                <CardTitle className="text-base flex items-center justify-between">
                  <span className="flex items-center gap-2"><DollarSign className="h-4 w-4 text-emerald-500" /> {s.label}</span>
                  <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </CardTitle>
              </CardHeader>
              <CardContent><p className="text-sm text-muted-foreground">{s.desc}</p></CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}
