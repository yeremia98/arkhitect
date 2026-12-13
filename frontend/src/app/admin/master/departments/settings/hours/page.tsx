"use client"

import Link from "next/link"
import { ArrowLeft, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function WorkingHoursPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" className="cursor-pointer">
          <Link href="/admin/master/departments/settings"><ArrowLeft className="h-4 w-4" /></Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Working Hours</h1>
          <p className="text-sm text-muted-foreground mt-1">Configure work schedule & shifts</p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card><CardHeader><CardTitle className="flex items-center gap-2 text-base"><Clock className="h-4 w-4 text-blue-500" /> Standard Shift</CardTitle></CardHeader><CardContent><p className="text-lg font-semibold">08:00 - 17:00</p><p className="text-xs text-muted-foreground">Mon - Fri</p></CardContent></Card>
        <Card><CardHeader><CardTitle className="flex items-center gap-2 text-base"><Clock className="h-4 w-4 text-amber-500" /> Flexi Hours</CardTitle></CardHeader><CardContent><p className="text-lg font-semibold">07:00 - 19:00</p><p className="text-xs text-muted-foreground">Core: 10:00 - 14:00</p></CardContent></Card>
      </div>
      <Card><CardContent className="p-6 text-sm text-muted-foreground">Configure working hours, shift patterns, overtime rules, and public holiday schedules per department.</CardContent></Card>
    </div>
  )
}
