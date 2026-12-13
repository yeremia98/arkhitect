"use client"

import Link from "next/link"
import { ArrowLeft, List } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function DepartmentListPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" className="cursor-pointer">
          <Link href="/admin/master/departments"><ArrowLeft className="h-4 w-4" /></Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Department List</h1>
          <p className="text-sm text-muted-foreground mt-1">View all departments</p>
        </div>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><List className="h-5 w-5 text-primary" /> All Departments</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">Browse the complete list of departments. Back to <Link href="/admin/master/departments" className="text-primary hover:underline">Departments overview</Link>.</p>
        </CardContent>
      </Card>
    </div>
  )
}
