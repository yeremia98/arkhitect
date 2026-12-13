"use client"

import { DollarSign, Target, Users, TrendingUp, ArrowUp, ArrowDown } from "lucide-react"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from "recharts"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

const salesData = [
  { month: "Jan", target: 80000, actual: 65000 },
  { month: "Feb", target: 85000, actual: 72000 },
  { month: "Mar", target: 90000, actual: 88000 },
  { month: "Apr", target: 95000, actual: 91000 },
  { month: "May", target: 100000, actual: 98000 },
  { month: "Jun", target: 105000, actual: 112000 },
  { month: "Jul", target: 110000, actual: 108000 },
  { month: "Aug", target: 115000, actual: 121000 },
  { month: "Sep", target: 120000, actual: 115000 },
  { month: "Oct", target: 125000, actual: 132000 },
  { month: "Nov", target: 130000, actual: 128000 },
  { month: "Dec", target: 140000, actual: 156000 },
]

const pipelineStages = [
  { name: "Lead", value: 45, color: "var(--chart-1)" },
  { name: "Qualified", value: 32, color: "var(--chart-2)" },
  { name: "Proposal", value: 24, color: "var(--chart-3)" },
  { name: "Negotiation", value: 18, color: "var(--chart-4)" },
  { name: "Closed Won", value: 12, color: "var(--chart-5)" },
]

const teamPerformance = [
  { name: "Alice Johnson", deals: 24, revenue: 384000 },
  { name: "Bob Smith", deals: 19, revenue: 292000 },
  { name: "Carol Davis", deals: 27, revenue: 415000 },
  { name: "Dave Wilson", deals: 15, revenue: 238000 },
  { name: "Eve Martin", deals: 22, revenue: 341000 },
]

const stats = [
  { label: "Total Revenue", value: "$1,284,000", icon: DollarSign, change: "+18.5%", positive: true },
  { label: "Deals Closed", value: "147", icon: Target, change: "+12.3%", positive: true },
  { label: "Conversion Rate", value: "24.8%", icon: TrendingUp, change: "+3.2%", positive: true },
  { label: "Active Leads", value: "1,892", icon: Users, change: "+8.1%", positive: true },
]

export default function SalesDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Sales Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">Track sales performance, pipeline health, and team metrics.</p>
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
                <span className={cn("inline-flex items-center gap-0.5 text-xs font-medium", stat.positive ? "text-green-600 dark:text-green-400" : "text-red-500 dark:text-red-400")}>
                  {stat.positive ? <ArrowUp className="size-3" /> : <ArrowDown className="size-3" />}
                  {stat.change}
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Sales vs Target</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={salesData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
                  <YAxis tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
                  <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: "8px", fontSize: 13 }} />
                  <Bar dataKey="target" fill="var(--muted-foreground)" radius={[4, 4, 0, 0]} opacity={0.4} />
                  <Bar dataKey="actual" fill="var(--chart-2)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Pipeline Stages</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center">
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={pipelineStages} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={4} dataKey="value" strokeWidth={0}>
                    {pipelineStages.map((entry) => <Cell key={entry.name} fill={entry.color} />)}
                  </Pie>
                  <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: "8px", fontSize: 13 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex flex-wrap justify-center gap-4 mt-2">
              {pipelineStages.map((stage) => (
                <div key={stage.name} className="flex items-center gap-2 text-xs">
                  <span className="size-3 rounded-sm" style={{ background: stage.color }} />
                  <span className="text-muted-foreground">{stage.name}</span>
                  <span className="font-medium">{stage.value}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Team Performance</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-left text-muted-foreground">
                <th className="p-3 font-medium">Name</th>
                <th className="p-3 font-medium">Deals Closed</th>
                <th className="p-3 font-medium">Revenue</th>
                <th className="p-3 font-medium">Avg Deal Size</th>
              </tr>
            </thead>
            <tbody>
              {teamPerformance.map((m) => (
                <tr key={m.name} className="border-b last:border-0">
                  <td className="p-3 font-medium">{m.name}</td>
                  <td className="p-3">{m.deals}</td>
                  <td className="p-3">${m.revenue.toLocaleString()}</td>
                  <td className="p-3">${Math.round(m.revenue / m.deals).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  )
}
