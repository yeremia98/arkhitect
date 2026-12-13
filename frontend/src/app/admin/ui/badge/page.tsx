"use client"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { X, Bell, Check, AlertCircle, Clock, ArrowRight, Mail } from "lucide-react"

export default function BadgePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Badge</h1>
        <p className="text-sm text-muted-foreground mt-1">Badge component for status, notifications, labels, and counts.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Badge Variants</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap items-center gap-4">
          <Badge>Default</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="destructive">Destructive</Badge>
          <Badge variant="outline">Outline</Badge>
          <Badge className="bg-green-500 text-white hover:bg-green-600 dark:bg-green-600 dark:hover:bg-green-700">Success</Badge>
          <Badge className="bg-yellow-500 text-white hover:bg-yellow-600 dark:bg-yellow-600 dark:hover:bg-yellow-700">Warning</Badge>
          <Badge className="bg-blue-500 text-white hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-700">Info</Badge>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Status Badges</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap items-center gap-4">
          <Badge className="gap-1.5"><span className="size-1.5 rounded-full bg-green-500" /> Active</Badge>
          <Badge variant="secondary" className="gap-1.5"><span className="size-1.5 rounded-full bg-yellow-500" /> Pending</Badge>
          <Badge variant="destructive" className="gap-1.5"><span className="size-1.5 rounded-full bg-red-500" /> Blocked</Badge>
          <Badge variant="outline" className="gap-1.5"><span className="size-1.5 rounded-full bg-blue-500" /> Draft</Badge>
          <Badge className="gap-1.5 bg-purple-500 text-white hover:bg-purple-600 dark:bg-purple-600 dark:hover:bg-purple-700"><span className="size-1.5 rounded-full bg-white" /> Review</Badge>
          <Badge className="gap-1.5 bg-green-500 text-white hover:bg-green-600 dark:bg-green-600 dark:hover:bg-green-700"><Check className="size-3" /> Completed</Badge>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Notification Badges</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap items-center gap-8">
          <div className="relative">
            <Bell className="size-6 text-muted-foreground" />
            <Badge className="absolute -right-2 -top-2 flex size-5 items-center justify-center rounded-full p-0 text-[10px]">3</Badge>
          </div>
          <div className="relative">
            <AlertCircle className="size-6 text-muted-foreground" />
            <Badge variant="destructive" className="absolute -right-2 -top-2 flex size-5 items-center justify-center rounded-full p-0 text-[10px]">9+</Badge>
          </div>
          <div className="relative">
            <Mail className="size-6 text-muted-foreground" />
            <Badge variant="secondary" className="absolute -right-2 -top-2 flex size-5 items-center justify-center rounded-full p-0 text-[10px]">12</Badge>
          </div>
          <div className="flex items-center gap-2 rounded-lg border p-3">
            <span className="text-sm">Notifications</span>
            <Badge className="rounded-full">4</Badge>
          </div>
          <div className="flex items-center gap-2 rounded-lg border p-3">
            <span className="text-sm">Messages</span>
            <Badge variant="secondary" className="rounded-full">6</Badge>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Badge With Button</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap items-center gap-4">
          <Button size="sm">
            Inbox <Badge variant="secondary" className="ml-1.5 bg-white/20 text-white dark:bg-white/10">12</Badge>
          </Button>
          <Button variant="outline" size="sm">
            Updates <Badge className="ml-1.5 rounded-full">4</Badge>
          </Button>
          <Button variant="secondary" size="sm">
            Tasks <Badge variant="outline" className="ml-1.5">8</Badge>
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Pill Badges</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap items-center gap-3">
          <Badge className="rounded-full px-3">Default</Badge>
          <Badge variant="secondary" className="rounded-full px-3">Secondary</Badge>
          <Badge variant="destructive" className="rounded-full px-3">Destructive</Badge>
          <Badge variant="outline" className="rounded-full px-3">Outline</Badge>
          <Badge className="rounded-full bg-green-500 px-3 text-white hover:bg-green-600">Success</Badge>
          <Badge className="rounded-full bg-blue-500 px-3 text-white hover:bg-blue-600">Info</Badge>
        </CardContent>
      </Card>
    </div>
  )
}


