"use client"

import { Users, Briefcase, Target, ArrowUp, ArrowDown, Eye, Phone } from "lucide-react"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { cn } from "@/lib/utils"

const dealsData = [
  { month: "Jan", won: 18, lost: 7 },
  { month: "Feb", won: 22, lost: 5 },
  { month: "Mar", won: 15, lost: 9 },
  { month: "Apr", won: 25, lost: 6 },
  { month: "May", won: 30, lost: 8 },
  { month: "Jun", won: 20, lost: 10 },
  { month: "Jul", won: 28, lost: 4 },
  { month: "Aug", won: 24, lost: 7 },
  { month: "Sep", won: 32, lost: 5 },
  { month: "Oct", won: 26, lost: 9 },
  { month: "Nov", won: 35, lost: 6 },
  { month: "Dec", won: 29, lost: 8 },
]

const recentLeads = [
  { name: "Sarah Miller", company: "Acme Corp", email: "sarah@acme.com", status: "New" as const },
  { name: "James Wilson", company: "TechStart Inc", email: "james@techstart.io", status: "Contacted" as const },
  { name: "Emily Chen", company: "CloudNine", email: "emily@cloudnine.co", status: "Qualified" as const },
  { name: "Michael Brown", company: "DataFlow", email: "michael@dataflow.dev", status: "Won" as const },
  { name: "Lisa Rodriguez", company: "GreenLeaf", email: "lisa@greenleaf.org", status: "Contacted" as const },
  { name: "David Kim", company: "NexGen", email: "david@nexgen.tech", status: "New" as const },
]

const leadStatusVariant = {
  New: "default" as const,
  Contacted: "secondary" as const,
  Qualified: "outline" as const,
  Won: "default" as const,
}

const stats = [
  { label: "Total Leads", value: "4,521", icon: Users, change: "+18.7%", positive: true },
  { label: "Won Deals", value: "$128,430", icon: Briefcase, change: "+24.3%", positive: true },
  { label: "Conversion", value: "24.8%", icon: Target, change: "+3.2%", positive: true },
]

export default function CrmDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">CRM Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Manage leads, track deals, and monitor your sales pipeline.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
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
          <CardTitle>Monthly Deals Won / Lost</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dealsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
                <YAxis tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
                <Tooltip
                  contentStyle={{
                    background: "var(--popover)",
                    border: "1px solid var(--border)",
                    borderRadius: "8px",
                    fontSize: 13,
                  }}
                />
                <Legend wrapperStyle={{ fontSize: 12, paddingTop: 8 }} />
                <Bar dataKey="won" name="Won" fill="var(--chart-3)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="lost" name="Lost" fill="var(--chart-5)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Recent Leads</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Company</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentLeads.map((lead) => (
                <TableRow key={lead.email}>
                  <TableCell className="font-medium">{lead.name}</TableCell>
                  <TableCell>{lead.company}</TableCell>
                  <TableCell className="text-muted-foreground">{lead.email}</TableCell>
                  <TableCell>
                    <Badge
                      variant={leadStatusVariant[lead.status]}
                      className={cn(
                        lead.status === "Won" && "bg-green-100 text-green-700 border-green-200 dark:bg-green-900/30 dark:text-green-400 dark:border-green-800"
                      )}
                    >
                      {lead.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Button variant="ghost" size="icon-xs">
                        <Eye className="size-3.5" />
                      </Button>
                      <Button variant="ghost" size="icon-xs">
                        <Phone className="size-3.5" />
                      </Button>
                    </div>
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
