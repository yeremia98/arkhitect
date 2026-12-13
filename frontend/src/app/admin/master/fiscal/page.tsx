"use client"

import { Calendar } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const years = [
  { period: "FY 2026", start: "01 Jan 2026", end: "31 Dec 2026", status: "Active" },
  { period: "FY 2025", start: "01 Jan 2025", end: "31 Dec 2025", status: "Closed" },
  { period: "FY 2024", start: "01 Jan 2024", end: "31 Dec 2024", status: "Closed" },
]

export default function FiscalYearPage() {
  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold tracking-tight text-foreground">Fiscal Year</h1><p className="text-sm text-muted-foreground mt-1">Accounting period</p></div>
      {years.map((y) => (
        <Card key={y.period}>
          <CardHeader><CardTitle className="flex items-center justify-between text-base">
            <span className="flex items-center gap-2"><Calendar className="h-4 w-4 text-primary" /> {y.period}</span>
            <span className={`text-xs font-medium px-2 py-0.5 rounded ${y.status === "Active" ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400" : "bg-muted text-muted-foreground"}`}>{y.status}</span>
          </CardTitle></CardHeader>
          <CardContent><p className="text-sm text-muted-foreground">{y.start} &mdash; {y.end}</p></CardContent>
        </Card>
      ))}
    </div>
  )
}
