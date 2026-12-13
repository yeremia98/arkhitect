"use client"

import Link from "next/link"
import { ArrowLeft, Settings, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const settings = [
  { label: "Approval Flow", href: "/admin/master/departments/settings/approval", desc: "Set approval hierarchy" },
  { label: "Budget Limits", href: "/admin/master/departments/settings/budget", desc: "Department budget caps" },
  { label: "Working Hours", href: "/admin/master/departments/settings/hours", desc: "Configure work schedule" },
]

export default function DepartmentSettingsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" className="cursor-pointer">
          <Link href="/admin/master/departments"><ArrowLeft className="h-4 w-4" /></Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Department Settings</h1>
          <p className="text-sm text-muted-foreground mt-1">Configure department rules & policies</p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {settings.map((s) => (
          <Link key={s.href} href={s.href}>
            <Card className="hover:border-primary/50 transition-colors cursor-pointer group">
              <CardHeader>
                <CardTitle className="text-base flex items-center justify-between">
                  {s.label}
                  <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{s.desc}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}
