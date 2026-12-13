"use client"

import Link from "next/link"
import { ArrowLeft, FolderTree, FolderOpen, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const tree = [
  { name: "Raw Materials", children: [{ name: "Packaging" }, { name: "Chemicals" }] },
  { name: "Finished Goods", children: [{ name: "Electronics" }, { name: "Furniture" }] },
  { name: "Spare Parts", children: [] },
]

export default function CategoryTreePage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" className="cursor-pointer">
          <Link href="/admin/master/categories"><ArrowLeft className="h-4 w-4" /></Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Category Tree</h1>
          <p className="text-sm text-muted-foreground mt-1">View hierarchy</p>
        </div>
      </div>
      <Card>
        <CardHeader><CardTitle className="flex items-center gap-2"><FolderTree className="h-5 w-5 text-primary" /> Hierarchy</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-3">
            {tree.map((node) => (
              <div key={node.name}>
                <div className="flex items-center gap-2 text-sm font-medium py-1.5">
                  <FolderOpen className="h-4 w-4 text-amber-500" />
                  {node.name}
                </div>
                {node.children.map((child) => (
                  <div key={child.name} className="ml-6 flex items-center gap-2 text-sm text-muted-foreground py-1">
                    <ChevronRight className="h-3 w-3" />
                    <FolderTree className="h-3.5 w-3.5 text-primary/60" />
                    {child.name}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
