"use client"

import Link from "next/link"
import { ArrowLeft, Receipt } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function PpnPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin/master/taxes" className="inline-flex size-9 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground"><ArrowLeft className="size-4" /></Link>
        <div><h1 className="text-2xl font-bold tracking-tight text-foreground">PPN (VAT)</h1><p className="text-sm text-muted-foreground mt-1">Value added tax configuration</p></div>
      </div>
      <Card><CardHeader><CardTitle className="flex items-center gap-2"><Receipt className="h-5 w-5 text-primary" /> PPN Settings</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex justify-between items-center py-2 border-b border-border/50"><span className="text-sm">Standard Rate</span><span className="text-sm font-medium">11%</span></div>
            <div className="flex justify-between items-center py-2 border-b border-border/50"><span className="text-sm">Export Rate</span><span className="text-sm font-medium">0%</span></div>
            <div className="flex justify-between items-center py-2"><span className="text-sm">Luxury Goods</span><span className="text-sm font-medium">20%</span></div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
