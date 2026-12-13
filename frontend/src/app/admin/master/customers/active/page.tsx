"use client"

import Link from "next/link"
import { ArrowLeft, UserCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function ActiveCustomersPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin/master/customers" className="inline-flex size-9 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground"><ArrowLeft className="size-4" /></Link>
        <div><h1 className="text-2xl font-bold tracking-tight text-foreground">Active Customers</h1><p className="text-sm text-muted-foreground mt-1">Currently active</p></div>
      </div>
      <Card><CardHeader><CardTitle className="flex items-center gap-2"><UserCheck className="h-5 w-5 text-emerald-500" /> Active Customers</CardTitle></CardHeader><CardContent><p className="text-sm text-muted-foreground">List of currently active customers with recent transactions. Back to <Link href="/admin/master/customers" className="text-primary hover:underline">all customers</Link>.</p></CardContent></Card>
    </div>
  )
}
