"use client"

import { ArrowLeft, Save, FolderTree } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import Link from "next/link"

export default function CreateCategoryPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" className="cursor-pointer">
          <Link href="/admin/master/categories"><ArrowLeft className="h-4 w-4" /></Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Add Category</h1>
          <p className="text-sm text-muted-foreground mt-1">New product category</p>
        </div>
      </div>
      <Separator />
      <Card className="max-w-2xl">
        <CardHeader><CardTitle className="flex items-center gap-2"><FolderTree className="h-5 w-5 text-primary" /> Category Details</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2"><Label>Category Name</Label><Input placeholder="e.g. Heavy Equipment" /></div>
          <div className="space-y-2"><Label>Parent Category</Label><Input placeholder="Leave empty for top-level" /></div>
          <div className="flex justify-end gap-3 pt-4">
            <Link href="/admin/master/categories" className="inline-flex h-8 items-center justify-center rounded-lg border border-border bg-background px-2.5 text-sm font-medium hover:bg-muted">Cancel</Link>
            <Button className="cursor-pointer gap-2"><Save className="h-4 w-4" /> Save Category</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
