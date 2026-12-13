"use client"

import Link from "next/link"
import { ArrowLeft, Receipt } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function PphPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin/master/taxes" className="inline-flex size-9 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground"><ArrowLeft className="size-4" /></Link>
        <div><h1 className="text-2xl font-bold tracking-tight text-foreground">PPh (Income Tax)</h1><p className="text-sm text-muted-foreground mt-1">Income tax configuration</p></div>
      </div>
      <Card><CardHeader><CardTitle className="flex items-center gap-2"><Receipt className="h-5 w-5 text-primary" /> PPh Settings</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex justify-between items-center py-2 border-b border-border/50"><span className="text-sm">PPh 21 (Employee)</span><span className="text-sm font-medium">Progressive 5-30%</span></div>
            <div className="flex justify-between items-center py-2 border-b border-border/50"><span className="text-sm">PPh 23 (Services)</span><span className="text-sm font-medium">2%</span></div>
            <div className="flex justify-between items-center py-2"><span className="text-sm">PPh Final (PP 23)</span><span className="text-sm font-medium">0.5%</span></div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
