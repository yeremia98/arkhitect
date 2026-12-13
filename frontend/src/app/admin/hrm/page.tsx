"use client"

import { Users, CalendarPlus, UserPlus, Building2, ArrowUp, ArrowDown } from "lucide-react"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { cn } from "@/lib/utils"

const departmentData = [
  { department: "Engineering", employees: 98 },
  { department: "Marketing", employees: 42 },
  { department: "Sales", employees: 55 },
  { department: "HR", employees: 18 },
  { department: "Finance", employees: 24 },
  { department: "Design", employees: 31 },
  { department: "Support", employees: 46 },
  { department: "Operations", employees: 28 },
]

const departmentColors = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
]

const recentActivity = [
  { employee: "Alice Johnson", action: "Completed onboarding", date: "2 hours ago", type: "completed" as const },
  { employee: "Bob Smith", action: "Submitted leave request", date: "5 hours ago", type: "pending" as const },
  { employee: "Carol White", action: "Promoted to Senior Dev", date: "1 day ago", type: "completed" as const },
  { employee: "David Brown", action: "Updated personal info", date: "2 days ago", type: "info" as const },
  { employee: "Eve Davis", action: "Resigned from position", date: "3 days ago", type: "alert" as const },
  { employee: "Frank Wilson", action: "Completed training", date: "4 days ago", type: "completed" as const },
]

const activityBadgeVariant = {
  completed: "default" as const,
  pending: "secondary" as const,
  info: "outline" as const,
  alert: "destructive" as const,
}

const stats = [
  { label: "Total Employees", value: "342", icon: Users, change: "+12", positive: true },
  { label: "On Leave", value: "12", icon: CalendarPlus, change: "-3", positive: true },
  { label: "New Hires", value: "8", icon: UserPlus, change: "+8", positive: true },
  { label: "Departments", value: "14", icon: Building2, change: "0", positive: true },
]

export default function HrmDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">HRM / Crypto Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Human resources overview and workforce analytics.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="flex items-center gap-4 p-4">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <stat.icon className="size-6 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="text-xl font-semibold">{stat.value}</p>
                <span
                  className={cn(
                    "inline-flex items-center gap-0.5 text-xs font-medium",
                    stat.positive ? "text-green-600 dark:text-green-400" : "text-red-500 dark:text-red-400"
                  )}
                >
                  {stat.positive ? <ArrowUp className="size-3" /> : <ArrowDown className="size-3" />}
                  {stat.change}
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Employees per Department</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={departmentData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="department" tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
                <YAxis tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
                <Tooltip
                  contentStyle={{
                    background: "var(--popover)",
                    border: "1px solid var(--border)",
                    borderRadius: "8px",
                    fontSize: 13,
                  }}
                />
                <Bar dataKey="employees" radius={[4, 4, 0, 0]}>
                  {departmentData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={departmentColors[index % departmentColors.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Employee</TableHead>
                <TableHead>Activity</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentActivity.map((item, i) => (
                <TableRow key={i}>
                  <TableCell className="font-medium">{item.employee}</TableCell>
                  <TableCell>{item.action}</TableCell>
                  <TableCell className="text-muted-foreground">{item.date}</TableCell>
                  <TableCell>
                    <Badge variant={activityBadgeVariant[item.type]}>
                      {item.type === "completed"
                        ? "Completed"
                        : item.type === "pending"
                          ? "Pending"
                          : item.type === "info"
                            ? "Info"
                            : "Alert"}
                    </Badge>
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
