"use client"

import Link from "next/link"
import { ArrowLeft, DollarSign } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function BudgetLimitsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" className="cursor-pointer">
          <Link href="/admin/master/departments/settings"><ArrowLeft className="h-4 w-4" /></Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Budget Limits</h1>
          <p className="text-sm text-muted-foreground mt-1">Department budget caps & thresholds</p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card><CardHeader><CardTitle className="flex items-center gap-2 text-base"><DollarSign className="h-4 w-4 text-emerald-500" /> Operational</CardTitle></CardHeader><CardContent><p className="text-2xl font-bold">Rp 500M</p><p className="text-xs text-muted-foreground">Annual cap</p></CardContent></Card>
        <Card><CardHeader><CardTitle className="flex items-center gap-2 text-base"><DollarSign className="h-4 w-4 text-blue-500" /> Project</CardTitle></CardHeader><CardContent><p className="text-2xl font-bold">Rp 250M</p><p className="text-xs text-muted-foreground">Per project cap</p></CardContent></Card>
      </div>
      <Card><CardContent className="p-6 text-sm text-muted-foreground">Configure spending limits, approval thresholds, and budget alert rules for each department.</CardContent></Card>
    </div>
  )
}
