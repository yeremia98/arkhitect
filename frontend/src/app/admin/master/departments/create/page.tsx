"use client"

import { useState } from "react"
import { ArrowLeft, Save, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import Link from "next/link"

export default function CreateDepartmentPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" className="cursor-pointer">
          <Link href="/admin/master/departments"><ArrowLeft className="h-4 w-4" /></Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Create Department</h1>
          <p className="text-sm text-muted-foreground mt-1">Add a new department</p>
        </div>
      </div>
      <Separator />
      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2"><Users className="h-5 w-5 text-primary" /> Department Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Department Name</Label>
            <Input id="name" placeholder="e.g. Quality Control" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="division">Division</Label>
            <Input id="division" placeholder="e.g. Operational" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="head">Department Head</Label>
            <Input id="head" placeholder="e.g. Ahmad Subagio" />
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="outline" className="cursor-pointer">
              <Link href="/admin/master/departments">Cancel</Link>
            </Button>
            <Button className="cursor-pointer gap-2"><Save className="h-4 w-4" /> Save Department</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
