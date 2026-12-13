"use client"

import { useState } from "react"
import { ArrowLeft, Save, Building2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import Link from "next/link"

export default function CreateDivisionPage() {
  const [name, setName] = useState("")
  const [head, setHead] = useState("")
  const [budget, setBudget] = useState("")

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" className="cursor-pointer">
          <Link href="/admin/master/divisions">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Create Division</h1>
          <p className="text-sm text-muted-foreground mt-1">Add a new company division</p>
        </div>
      </div>

      <Separator />

      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Building2 className="h-5 w-5 text-primary" />
            Division Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Division Name</Label>
            <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Operational Division" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="head">Division Head</Label>
            <Input id="head" value={head} onChange={(e) => setHead(e.target.value)} placeholder="e.g. Budi Santoso" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="budget">Annual Budget</Label>
            <Input id="budget" value={budget} onChange={(e) => setBudget(e.target.value)} placeholder="e.g. Rp 120.000.000" />
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="outline" className="cursor-pointer">
              <Link href="/admin/master/divisions">Cancel</Link>
            </Button>
            <Button className="cursor-pointer gap-2">
              <Save className="h-4 w-4" />
              Save Division
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
