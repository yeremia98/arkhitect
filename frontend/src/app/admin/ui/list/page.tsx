"use client"

import { Check, Dot, Star, Clock, Users, FileText, MoreHorizontal, Circle, AlertCircle, Calendar, ArrowUp } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"

const projects = [
  { name: "Website Redesign", status: "In Progress", priority: "High", team: 4, deadline: "2026-07-15", avatar: "WR", color: "bg-blue-500" },
  { name: "Mobile App v2", status: "Completed", priority: "Medium", team: 6, deadline: "2026-06-01", avatar: "MA", color: "bg-green-500" },
  { name: "API Integration", status: "In Progress", priority: "High", team: 3, deadline: "2026-07-30", avatar: "AI", color: "bg-purple-500" },
  { name: "Database Migration", status: "Pending", priority: "Low", team: 2, deadline: "2026-08-15", avatar: "DM", color: "bg-yellow-500" },
  { name: "Security Audit", status: "In Progress", priority: "Urgent", team: 5, deadline: "2026-06-20", avatar: "SA", color: "bg-red-500" },
]

const timeline = [
  { event: "Project kickoff meeting", date: "Jun 1, 2026", author: "Alice", type: "meeting" },
  { event: "Design mockups approved", date: "Jun 5, 2026", author: "Bob", type: "design" },
  { event: "Frontend development starts", date: "Jun 8, 2026", author: "Carol", type: "code" },
  { event: "API integration completed", date: "Jun 15, 2026", author: "David", type: "code" },
  { event: "QA testing phase begins", date: "Jun 20, 2026", author: "Eve", type: "testing" },
]

export default function ListPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">List</h1>
        <p className="text-sm text-muted-foreground mt-1">List component variations for ordered, unordered, description, action, and timeline lists.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Unordered List</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3 text-sm">
              {[
                "Dashboard overview with real-time analytics and KPIs",
                "User management with role-based access control",
                "Advanced reporting with custom dashboard widgets",
                "System configuration and environment settings",
                "Notification preferences and multi-channel alerts",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <Dot className="size-3 text-primary" />
                  </span>
                  <span className="text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Ordered List</CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="space-y-3 text-sm">
              {[
                "Create a new project workspace and invite team members",
                "Configure project settings and define permission roles",
                "Set up integrations with external tools and services",
                "Define workflow automation rules and triggers",
                "Launch dashboard and monitor real-time performance",
              ].map((item, idx) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-medium text-primary">{idx + 1}</span>
                  <span className="text-muted-foreground">{item}</span>
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Checklist</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4 text-sm">
              {[
                { text: "Requirements gathering completed", done: true },
                { text: "Design mockups approved by stakeholders", done: true },
                { text: "Frontend development in progress", done: false },
                { text: "Backend API implementation and testing", done: false },
                { text: "QA testing and bug fixes before launch", done: false },
              ].map((item) => (
                <li key={item.text} className="flex items-start gap-3">
                  <span className={`flex size-5 shrink-0 items-center justify-center rounded-full border transition-colors ${item.done ? "border-green-500 bg-green-500" : "border-muted-foreground/30"}`}>
                    {item.done && <Check className="size-3 text-white" />}
                  </span>
                  <span className={item.done ? "text-muted-foreground line-through" : ""}>{item.text}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Description List</CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="space-y-3 text-sm">
              {[
                { term: "Project Name", desc: "Admin Dashboard Template v2.0", icon: FileText, color: "text-blue-500 dark:text-blue-400" },
                { term: "Version", desc: "2.0.0 — Latest stable release with new features", icon: Star, color: "text-yellow-500 dark:text-yellow-400" },
                { term: "Last Updated", desc: "June 15, 2026 by Development Team", icon: Clock, color: "text-purple-500 dark:text-purple-400" },
                { term: "Team Size", desc: "8 active contributors across 3 time zones", icon: Users, color: "text-green-500 dark:text-green-400" },
              ].map((item) => (
                <div key={item.term} className="flex gap-3 rounded-lg border bg-muted/20 p-3">
                  <item.icon className={`mt-0.5 size-4 shrink-0 ${item.color}`} />
                  <div>
                    <dt className="font-medium text-foreground">{item.term}</dt>
                    <dd className="mt-0.5 text-muted-foreground">{item.desc}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Action List</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {projects.map((p, idx) => (
            <div key={p.name} className={`flex items-center gap-4 px-5 py-3.5 ${idx < projects.length - 1 ? "border-b" : ""} hover:bg-muted/20 transition-colors`}>
              <Avatar className="size-9">
                <AvatarFallback className={`${p.color} text-xs text-white`}>{p.avatar}</AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium">{p.name}</p>
                <div className="flex items-center gap-2 mt-0.5">
                  <Calendar className="size-3 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">{p.deadline}</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant={p.priority === "Urgent" ? "destructive" : p.priority === "High" ? "default" : "secondary"} className="text-[10px]">{p.priority}</Badge>
                <span className="text-xs text-muted-foreground">{p.team} members</span>
                <Button variant="ghost" size="icon-xs"><MoreHorizontal className="size-3.5" /></Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Timeline List</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative pl-6 space-y-6">
            <div className="absolute left-[7px] top-2 h-[calc(100%-16px)] w-0.5 bg-muted" />
            {timeline.map((item, idx) => (
              <div key={idx} className="relative">
                <div className={`absolute -left-[21px] flex size-3.5 items-center justify-center rounded-full border-2 ${
                  item.type === "meeting" ? "border-blue-500 bg-blue-500/20"
                  : item.type === "design" ? "border-purple-500 bg-purple-500/20"
                  : item.type === "code" ? "border-green-500 bg-green-500/20"
                  : "border-orange-500 bg-orange-500/20"
                }`}>
                  <div className={`size-1.5 rounded-full ${
                    item.type === "meeting" ? "bg-blue-500"
                    : item.type === "design" ? "bg-purple-500"
                    : item.type === "code" ? "bg-green-500"
                    : "bg-orange-500"
                  }`} />
                </div>
                <div className="rounded-lg border bg-muted/20 p-3">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium">{item.event}</p>
                    <Badge variant="outline" className="text-[10px]">{item.type}</Badge>
                  </div>
                  <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                    <Calendar className="size-3" />
                    <span>{item.date}</span>
                    <span>by {item.author}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
