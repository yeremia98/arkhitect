"use client"

import Link from "next/link"
import { ArrowLeft, Receipt } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function TaxSettingsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" className="cursor-pointer">
          <Link href="/admin/master/products/pricing"><ArrowLeft className="h-4 w-4" /></Link>
        </Button>
        <div><h1 className="text-2xl font-bold tracking-tight text-foreground">Tax Settings</h1><p className="text-sm text-muted-foreground mt-1">Tax rate configuration</p></div>
      </div>
      <Card>
        <CardHeader><CardTitle className="flex items-center gap-2"><Receipt className="h-5 w-5 text-primary" /> Tax Configuration</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex justify-between items-center py-2 border-b border-border/50"><span className="text-sm">PPN (VAT)</span><span className="text-sm font-medium">11%</span></div>
            <div className="flex justify-between items-center py-2 border-b border-border/50"><span className="text-sm">PPh 23</span><span className="text-sm font-medium">2%</span></div>
            <div className="flex justify-between items-center py-2"><span className="text-sm">Luxury Tax</span><span className="text-sm font-medium">20%</span></div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
