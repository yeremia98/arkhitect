"use client"

import { useState } from "react"
import {
  MapPin,
  Link,
  Calendar,
  MessageSquare,
  Share2,
  Heart,
  Users,
  Image,
  Activity,
  UserPlus,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"

const stats = [
  { label: "Posts", value: "1,245" },
  { label: "Followers", value: "8.4k" },
  { label: "Following", value: "532" },
]

const activities = [
  { icon: Heart, text: "Liked a post by Sarah Johnson", time: "2 min ago", color: "text-red-500 dark:text-red-400" },
  { icon: MessageSquare, text: "Commented on 'Design System Update'", time: "15 min ago", color: "text-blue-500 dark:text-blue-400" },
  { icon: Users, text: "Joined 'UI/UX Community' group", time: "1 hour ago", color: "text-green-500 dark:text-green-400" },
  { icon: Image, text: "Uploaded 3 new screenshots", time: "3 hours ago", color: "text-purple-500 dark:text-purple-400" },
  { icon: Activity, text: "Completed 'React Advanced' course", time: "1 day ago", color: "text-orange-500 dark:text-orange-400" },
  { icon: UserPlus, text: "Followed by Michael Chen", time: "2 days ago", color: "text-cyan-500 dark:text-cyan-400" },
]

const connections = [
  { name: "Sarah Johnson", role: "UX Designer", initials: "SJ" },
  { name: "Michael Chen", role: "Frontend Dev", initials: "MC" },
  { name: "Emily Davis", role: "Product Manager", initials: "ED" },
  { name: "James Wilson", role: "Backend Dev", initials: "JW" },
  { name: "Lisa Anderson", role: "Graphic Designer", initials: "LA" },
  { name: "David Kim", role: "DevOps Engineer", initials: "DK" },
  { name: "Anna Martinez", role: "Data Analyst", initials: "AM" },
  { name: "Tom Brown", role: "Marketing Lead", initials: "TB" },
]

const tabs = ["Overview", "Activity", "Connections"]

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState("Overview")

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Profile</h1>

      <Card className="overflow-hidden">
        <div className="h-40 bg-gradient-to-r from-primary/80 via-primary to-purple-600" />
        <div className="relative px-6 pb-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="relative -mt-14">
              <Avatar size="lg" className="size-28 ring-4 ring-background">
                <AvatarImage src="/avatars/admin.png" />
                <AvatarFallback className="text-2xl">AU</AvatarFallback>
              </Avatar>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <MessageSquare className="mr-1.5 size-3.5" /> Message
              </Button>
              <Button size="sm">
                <UserPlus className="mr-1.5 size-3.5" /> Follow
              </Button>
            </div>
          </div>
          <div className="mt-4">
            <h2 className="text-xl font-semibold">Admin User</h2>
            <p className="text-sm text-muted-foreground">Principal Architect</p>
            <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <MapPin className="size-3.5" /> San Francisco, CA
              </span>
              <span className="flex items-center gap-1">
                <Link className="size-3.5" /> adminkit.dev
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="size-3.5" /> Joined Jan 2024
              </span>
            </div>
          </div>
          <div className="mt-4 flex gap-6">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-lg font-semibold">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </Card>

      <div className="flex gap-1 border-b">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={cn(
              "px-4 py-2 text-sm font-medium transition-colors",
              activeTab === tab
                ? "border-b-2 border-primary text-primary"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === "Overview" && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle>Bio</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Senior software architect with over 10 years of experience building scalable web
                applications. Passionate about design systems, developer experience, and open-source
                contributions. Currently leading the frontend architecture team at AdminKit.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { label: "Projects Completed", value: "48" },
                { label: "Open Source Repos", value: "23" },
                { label: "Certifications", value: "12" },
                { label: "Years Experience", value: "10+" },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">{item.label}</span>
                  <Badge variant="secondary">{item.value}</Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      )}

      {activeTab === "Activity" && (
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-0">
              {activities.map((activity, i) => (
                <div key={i} className="relative flex gap-4 pb-6 last:pb-0">
                  {i < activities.length - 1 && (
                    <div className="absolute left-[15px] top-8 h-full w-px bg-border" />
                  )}
                  <div className={cn("rounded-full p-2 bg-muted", activity.color)}>
                    <activity.icon className="size-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm">{activity.text}</p>
                    <p className="text-xs text-muted-foreground">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {activeTab === "Connections" && (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
          {connections.map((connection) => (
            <Card key={connection.name}>
              <CardContent className="flex flex-col items-center py-6 text-center">
                <Avatar size="lg">
                  <AvatarFallback>{connection.initials}</AvatarFallback>
                </Avatar>
                <p className="mt-3 text-sm font-medium">{connection.name}</p>
                <p className="text-xs text-muted-foreground">{connection.role}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
