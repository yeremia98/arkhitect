"use client"

import Link from "next/link"
import { ArrowLeft, UserX } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function InactiveCustomersPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin/master/customers" className="inline-flex size-9 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground"><ArrowLeft className="size-4" /></Link>
        <div><h1 className="text-2xl font-bold tracking-tight text-foreground">Inactive Customers</h1><p className="text-sm text-muted-foreground mt-1">Archived customers</p></div>
      </div>
      <Card><CardHeader><CardTitle className="flex items-center gap-2"><UserX className="h-5 w-5 text-muted-foreground" /> Inactive Customers</CardTitle></CardHeader><CardContent><p className="text-sm text-muted-foreground">Archived and inactive customer records. Back to <Link href="/admin/master/customers" className="text-primary hover:underline">all customers</Link>.</p></CardContent></Card>
    </div>
  )
}
