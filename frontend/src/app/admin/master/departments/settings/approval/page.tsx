"use client"

import Link from "next/link"
import { ArrowLeft, CheckCircle2, XCircle, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function ApprovalFlowPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" className="cursor-pointer">
          <Link href="/admin/master/departments/settings"><ArrowLeft className="h-4 w-4" /></Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Approval Flow</h1>
          <p className="text-sm text-muted-foreground mt-1">Set approval hierarchy & workflows</p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card><CardHeader><CardTitle className="flex items-center gap-2 text-base"><CheckCircle2 className="h-4 w-4 text-emerald-500" /> Auto-Approved</CardTitle></CardHeader><CardContent><p className="text-2xl font-bold">34</p><p className="text-xs text-muted-foreground mt-1">This month</p></CardContent></Card>
        <Card><CardHeader><CardTitle className="flex items-center gap-2 text-base"><XCircle className="h-4 w-4 text-red-500" /> Rejected</CardTitle></CardHeader><CardContent><p className="text-2xl font-bold">7</p><p className="text-xs text-muted-foreground mt-1">This month</p></CardContent></Card>
        <Card><CardHeader><CardTitle className="flex items-center gap-2 text-base"><Clock className="h-4 w-4 text-amber-500" /> Pending</CardTitle></CardHeader><CardContent><p className="text-2xl font-bold">12</p><p className="text-xs text-muted-foreground mt-1">Awaiting review</p></CardContent></Card>
      </div>
      <Card><CardContent className="p-6 text-sm text-muted-foreground">Configure approval rules, multi-level sign-offs, and escalation policies for department workflows.</CardContent></Card>
    </div>
  )
}
