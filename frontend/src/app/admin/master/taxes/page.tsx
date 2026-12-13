"use client"

import Link from "next/link"
import { ArrowLeft, Receipt, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const sections = [
  { label: "PPN (VAT)", href: "/admin/master/taxes/ppn", desc: "Value added tax" },
  { label: "PPh (Income)", href: "/admin/master/taxes/pph", desc: "Income tax" },
  { label: "Tax Reports", href: "/admin/master/taxes/reports", desc: "Tax filing reports" },
]

export default function TaxConfigurationPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin/master" className="inline-flex size-9 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground"><ArrowLeft className="size-4" /></Link>
        <div><h1 className="text-2xl font-bold tracking-tight text-foreground">Tax Configuration</h1><p className="text-sm text-muted-foreground mt-1">Tax setup & configuration</p></div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {sections.map((s) => (
          <Link key={s.href} href={s.href}>
            <Card className="hover:border-primary/50 transition-colors cursor-pointer group h-full">
              <CardHeader><CardTitle className="text-base flex items-center justify-between">
                <span className="flex items-center gap-2"><Receipt className="h-4 w-4 text-primary" /> {s.label}</span>
                <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
              </CardTitle></CardHeader>
              <CardContent><p className="text-sm text-muted-foreground">{s.desc}</p></CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}
