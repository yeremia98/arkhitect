"use client"

import Link from "next/link"
import { ArrowLeft, BarChart3, TrendingUp, TrendingDown, DollarSign } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function ProductReportsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" className="cursor-pointer">
          <Link href="/admin/master/products"><ArrowLeft className="h-4 w-4" /></Link>
        </Button>
        <div><h1 className="text-2xl font-bold tracking-tight text-foreground">Product Reports</h1><p className="text-sm text-muted-foreground mt-1">Product analytics</p></div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm font-medium text-muted-foreground">Total Revenue</CardTitle></CardHeader><CardContent><p className="text-2xl font-bold">Rp 2.4M</p><p className="text-xs text-emerald-600 flex items-center gap-1 mt-1"><TrendingUp className="h-3 w-3" /> +8.2%</p></CardContent></Card>
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm font-medium text-muted-foreground">Top Product</CardTitle></CardHeader><CardContent><p className="text-lg font-bold">Conveyor Belt X-100</p><p className="text-xs text-muted-foreground">45 units sold</p></CardContent></Card>
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm font-medium text-muted-foreground">Avg. Margin</CardTitle></CardHeader><CardContent><p className="text-2xl font-bold">32.5%</p><p className="text-xs text-red-600 flex items-center gap-1 mt-1"><TrendingDown className="h-3 w-3" /> -1.2%</p></CardContent></Card>
      </div>
      <Card><CardHeader><CardTitle className="flex items-center gap-2"><BarChart3 className="h-5 w-5 text-primary" /> Analytics</CardTitle></CardHeader><CardContent><p className="text-sm text-muted-foreground">Detailed product analytics with sales trends, margin analysis, and inventory turnover reports.</p></CardContent></Card>
    </div>
  )
}
