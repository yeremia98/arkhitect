"use client"

import { DollarSign, Users, Activity, CreditCard, ArrowUp, ArrowDown } from "lucide-react"
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, LineChart, Line } from "recharts"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

const mrrData = [
  { month: "Jan", mrr: 45000, churned: 3200, new: 8500 },
  { month: "Feb", mrr: 49800, churned: 2800, new: 9200 },
  { month: "Mar", mrr: 54200, churned: 3500, new: 10100 },
  { month: "Apr", mrr: 58800, churned: 3100, new: 10700 },
  { month: "May", mrr: 62400, churned: 2900, new: 11500 },
  { month: "Jun", mrr: 67200, churned: 3400, new: 12300 },
  { month: "Jul", mrr: 71800, churned: 3800, new: 13100 },
  { month: "Aug", mrr: 76800, churned: 3200, new: 14000 },
  { month: "Sep", mrr: 81500, churned: 3600, new: 14800 },
  { month: "Oct", mrr: 86400, churned: 4100, new: 15600 },
  { month: "Nov", mrr: 91200, churned: 3800, new: 16200 },
  { month: "Dec", mrr: 97600, churned: 4200, new: 17500 },
]

const userGrowth = [
  { month: "Jan", active: 1200, total: 2400 },
  { month: "Feb", active: 1350, total: 2650 },
  { month: "Mar", active: 1480, total: 2900 },
  { month: "Apr", active: 1620, total: 3200 },
  { month: "May", active: 1780, total: 3500 },
  { month: "Jun", active: 1950, total: 3850 },
]

const plans = [
  { name: "Starter", customers: 245, mrr: 24500, churn: "3.2%" },
  { name: "Professional", customers: 189, mrr: 47250, churn: "1.8%" },
  { name: "Enterprise", customers: 62, mrr: 31000, churn: "0.5%" },
]

const stats = [
  { label: "Monthly Recurring Revenue", value: "$97,600", icon: DollarSign, change: "+7.2%", positive: true },
  { label: "Active Users", value: "1,950", icon: Users, change: "+9.5%", positive: true },
  { label: "Net MRR Growth", value: "$13,400", icon: Activity, change: "+15.8%", positive: true },
  { label: "Avg Revenue Per User", value: "$42.50", icon: CreditCard, change: "+4.1%", positive: true },
]

export default function SaaSBoard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">SaaS Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">Monitor MRR, user growth, churn, and subscription metrics.</p>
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
            <CardTitle>MRR Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={mrrData}>
                  <defs>
                    <linearGradient id="mrrGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--chart-2)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="var(--chart-2)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
                  <YAxis tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
                  <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: "8px", fontSize: 13 }} />
                  <Area type="monotone" dataKey="mrr" stroke="var(--chart-2)" strokeWidth={2} fill="url(#mrrGradient)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>User Growth</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={userGrowth}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
                  <YAxis tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
                  <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: "8px", fontSize: 13 }} />
                  <Bar dataKey="active" fill="var(--chart-2)" radius={[4, 4, 0, 0]} name="Active Users" />
                  <Bar dataKey="total" fill="var(--primary)" radius={[4, 4, 0, 0]} name="Total Users" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {plans.map((plan) => (
          <Card key={plan.name}>
            <CardHeader>
              <CardTitle>{plan.name}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Customers</span>
                <span className="font-medium">{plan.customers}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">MRR</span>
                <span className="font-medium">${plan.mrr.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Churn Rate</span>
                <span className={cn("font-medium", parseFloat(plan.churn) > 2 ? "text-red-500 dark:text-red-400" : "text-green-600 dark:text-green-400")}>{plan.churn}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
