"use client"

import { DollarSign, TrendingUp, TrendingDown, PiggyBank, ArrowUp, ArrowDown } from "lucide-react"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, AreaChart, Area } from "recharts"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

const monthlyData = [
  { month: "Jan", revenue: 42000, expenses: 28000, profit: 14000 },
  { month: "Feb", revenue: 45000, expenses: 29000, profit: 16000 },
  { month: "Mar", revenue: 48000, expenses: 31000, profit: 17000 },
  { month: "Apr", revenue: 51000, expenses: 32000, profit: 19000 },
  { month: "May", revenue: 49000, expenses: 30000, profit: 19000 },
  { month: "Jun", revenue: 54000, expenses: 33000, profit: 21000 },
  { month: "Jul", revenue: 58000, expenses: 34000, profit: 24000 },
  { month: "Aug", revenue: 61000, expenses: 35000, profit: 26000 },
  { month: "Sep", revenue: 59000, expenses: 36000, profit: 23000 },
  { month: "Oct", revenue: 63000, expenses: 37000, profit: 26000 },
  { month: "Nov", revenue: 67000, expenses: 38000, profit: 29000 },
  { month: "Dec", revenue: 72000, expenses: 40000, profit: 32000 },
]

const cashFlow = [
  { month: "Jan", inflow: 50000, outflow: 32000 },
  { month: "Feb", inflow: 52000, outflow: 34000 },
  { month: "Mar", inflow: 55000, outflow: 35000 },
  { month: "Apr", inflow: 58000, outflow: 37000 },
  { month: "May", inflow: 56000, outflow: 36000 },
  { month: "Jun", inflow: 62000, outflow: 38000 },
]

const transactions = [
  { id: "INV-001", client: "Acme Corp", amount: 12500, type: "Income" as const, date: "2026-06-01" },
  { id: "INV-002", client: "Globex Inc", amount: 8700, type: "Income" as const, date: "2026-06-02" },
  { id: "EXP-001", description: "Cloud Hosting", amount: 2400, type: "Expense" as const, date: "2026-06-02" },
  { id: "INV-003", client: "Initech", amount: 15300, type: "Income" as const, date: "2026-06-03" },
  { id: "EXP-002", description: "Office Rent", amount: 4500, type: "Expense" as const, date: "2026-06-03" },
  { id: "INV-004", client: "Umbrella Co", amount: 6200, type: "Income" as const, date: "2026-06-04" },
]

const stats = [
  { label: "Total Revenue", value: "$687,432", icon: DollarSign, change: "+12.5%", positive: true },
  { label: "Net Profit", value: "$264,890", icon: TrendingUp, change: "+18.3%", positive: true },
  { label: "Expenses", value: "$422,542", icon: TrendingDown, change: "+5.2%", positive: false },
  { label: "Cash Reserve", value: "$1,892,340", icon: PiggyBank, change: "+8.7%", positive: true },
]

export default function FinanceDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Finance Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">Monitor revenue, expenses, and cash flow across your organization.</p>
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
            <CardTitle>Revenue & Profit</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
                  <YAxis tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
                  <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: "8px", fontSize: 13 }} />
                  <Bar dataKey="revenue" fill="var(--primary)" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="profit" fill="var(--chart-3)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Cash Flow</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={cashFlow}>
                  <defs>
                    <linearGradient id="inflowGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--chart-2)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="var(--chart-2)" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="outflowGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--chart-4)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="var(--chart-4)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
                  <YAxis tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
                  <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: "8px", fontSize: 13 }} />
                  <Area type="monotone" dataKey="inflow" stroke="var(--chart-2)" strokeWidth={2} fill="url(#inflowGradient)" />
                  <Area type="monotone" dataKey="outflow" stroke="var(--chart-4)" strokeWidth={2} fill="url(#outflowGradient)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Transactions</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-left text-muted-foreground">
                <th className="p-3 font-medium">ID / Client</th>
                <th className="p-3 font-medium">Amount</th>
                <th className="p-3 font-medium">Type</th>
                <th className="p-3 font-medium">Date</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((t) => (
                <tr key={t.id} className="border-b last:border-0">
                  <td className="p-3">
                    <span className="font-medium">{t.id}</span>
                    <span className="ml-2 text-muted-foreground">{t.client || t.description}</span>
                  </td>
                  <td className="p-3 font-medium">${t.amount.toLocaleString()}</td>
                  <td className="p-3">
                    <span className={cn("rounded-full px-2 py-0.5 text-xs font-medium", t.type === "Income" ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400")}>
                      {t.type}
                    </span>
                  </td>
                  <td className="p-3 text-muted-foreground">{t.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  )
}
