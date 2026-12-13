"use client"

import Link from "next/link"
import { ArrowLeft, FileText, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const reports = [
  { name: "PPN Monthly Return", period: "June 2026", status: "Filed" },
  { name: "PPh 21 Summary", period: "June 2026", status: "Pending" },
  { name: "Corporate Income Tax", period: "FY 2025", status: "Filed" },
]

export default function TaxReportsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin/master/taxes" className="inline-flex size-9 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground"><ArrowLeft className="size-4" /></Link>
        <div><h1 className="text-2xl font-bold tracking-tight text-foreground">Tax Reports</h1><p className="text-sm text-muted-foreground mt-1">Tax filing reports</p></div>
      </div>
      {reports.map((r) => (
        <Card key={r.name}>
          <CardHeader><CardTitle className="flex items-center justify-between text-base">
            <span className="flex items-center gap-2"><FileText className="h-4 w-4 text-primary" /> {r.name}</span>
            <div className="flex items-center gap-3">
              <span className="text-sm text-muted-foreground">{r.period}</span>
              <span className={`text-xs font-medium px-2 py-0.5 rounded ${r.status === "Filed" ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400" : "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400"}`}>{r.status}</span>
              <Button variant="ghost" size="icon" className="h-8 w-8 cursor-pointer"><Download className="h-4 w-4" /></Button>
            </div>
          </CardTitle></CardHeader>
        </Card>
      ))}
    </div>
  )
}
