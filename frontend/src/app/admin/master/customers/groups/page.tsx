"use client"

import { useState } from "react"
import { ArrowLeft, Plus, Users, Edit, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

const groups = [
  { name: "VIP Customers", members: 12, desc: "High-value accounts" },
  { name: "Wholesale", members: 45, desc: "Bulk order buyers" },
  { name: "Retail", members: 230, desc: "Individual consumers" },
  { name: "Government", members: 8, desc: "Institutional buyers" },
]

export default function CustomerGroupsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/admin/master/customers" className="inline-flex size-9 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground"><ArrowLeft className="size-4" /></Link>
          <div><h1 className="text-2xl font-bold tracking-tight text-foreground">Customer Groups</h1><p className="text-sm text-muted-foreground mt-1">Group management</p></div>
        </div>
        <Button className="cursor-pointer gap-2"><Plus className="h-4 w-4" /> Add Group</Button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {groups.map((g) => (
          <Card key={g.name}>
            <CardHeader><CardTitle className="flex items-center justify-between text-base">
              <span className="flex items-center gap-2"><Users className="h-4 w-4 text-primary" /> {g.name}</span>
              <span className="text-sm text-muted-foreground">{g.members} members</span>
            </CardTitle></CardHeader>
            <CardContent className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">{g.desc}</p>
              <div className="flex gap-1">
                <Button variant="ghost" size="icon" className="h-8 w-8 cursor-pointer"><Edit className="h-3.5 w-3.5" /></Button>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-red-500 hover:text-red-600 cursor-pointer"><Trash2 className="h-3.5 w-3.5" /></Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
