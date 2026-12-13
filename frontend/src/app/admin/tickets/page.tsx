"use client"

import { Search, Headset, Clock, CheckCircle2, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"

const stats = [
  { label: "Open", value: "23", icon: AlertCircle, color: "text-red-500", bg: "bg-red-500/10" },
  { label: "In Progress", value: "12", icon: Clock, color: "text-orange-500", bg: "bg-orange-500/10" },
  { label: "Resolved", value: "45", icon: CheckCircle2, color: "text-green-500", bg: "bg-green-500/10" },
  { label: "Total", value: "80", icon: Headset, color: "text-primary", bg: "bg-primary/10" },
]

const tickets = [
  { id: "TKT-001", subject: "Login page not loading on Safari", customer: "Sarah Johnson", priority: "High" as const, status: "Open" as const, date: "Jun 25, 2026", assignee: "AJ", initials: "SJ" },
  { id: "TKT-002", subject: "Dashboard charts rendering issue", customer: "Michael Chen", priority: "Medium" as const, status: "In Progress" as const, date: "Jun 24, 2026", assignee: "BK", initials: "MC" },
  { id: "TKT-003", subject: "Email notifications not sending", customer: "Emily Davis", priority: "High" as const, status: "Open" as const, date: "Jun 24, 2026", assignee: "CL", initials: "ED" },
  { id: "TKT-004", subject: "Data export CSV format broken", customer: "James Wilson", priority: "Low" as const, status: "Resolved" as const, date: "Jun 23, 2026", assignee: "DM", initials: "JW" },
  { id: "TKT-005", subject: "Mobile menu not closing on tap", customer: "Lisa Anderson", priority: "Medium" as const, status: "In Progress" as const, date: "Jun 22, 2026", assignee: "EN", initials: "LA" },
  { id: "TKT-006", subject: "Billing calculation off by $0.01", customer: "David Kim", priority: "Low" as const, status: "Resolved" as const, date: "Jun 21, 2026", assignee: "FO", initials: "DK" },
  { id: "TKT-007", subject: "Search autocomplete not working", customer: "Anna Martinez", priority: "High" as const, status: "Open" as const, date: "Jun 20, 2026", assignee: "GP", initials: "AM" },
  { id: "TKT-008", subject: "Two-factor authentication timeout", customer: "Tom Brown", priority: "Medium" as const, status: "In Progress" as const, date: "Jun 19, 2026", assignee: "HQ", initials: "TB" },
]

const priorityColors = {
  High: "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20",
  Medium: "bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/20",
  Low: "bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20",
}

const statusColors = {
  Open: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
  "In Progress": "bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/20",
  Resolved: "bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20",
}

export default function TicketsPage() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Support Tickets</h1>
        <Button>
          <Headset className="mr-1.5" /> New Ticket
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="flex items-center gap-3 py-4">
              <div className={cn("flex size-10 items-center justify-center rounded-lg", stat.bg)}>
                <stat.icon className={cn("size-5", stat.color)} />
              </div>
              <div>
                <p className="text-2xl font-semibold">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <div className="relative max-w-sm flex-1">
          <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search tickets..." className="pl-8" />
        </div>
        <Button variant="outline">Filter</Button>
      </div>

      <Card>
        <CardContent className="px-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Ticket #</TableHead>
                <TableHead>Subject</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Assignee</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tickets.map((ticket) => (
                <TableRow key={ticket.id}>
                  <TableCell className="font-medium">{ticket.id}</TableCell>
                  <TableCell className="max-w-[250px] truncate">{ticket.subject}</TableCell>
                  <TableCell>{ticket.customer}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={cn(priorityColors[ticket.priority])}>
                      {ticket.priority}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={cn(statusColors[ticket.status])}>
                      {ticket.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{ticket.date}</TableCell>
                  <TableCell>
                    <Avatar size="sm">
                      <AvatarFallback className="text-[10px]">{ticket.initials}</AvatarFallback>
                    </Avatar>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
