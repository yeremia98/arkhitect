"use client"

import { TrendingUp, TrendingDown, DollarSign, BarChart3, ArrowUp, ArrowDown } from "lucide-react"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

const portfolioData = [
  { month: "Jan", value: 245000, benchmark: 232000 },
  { month: "Feb", value: 252000, benchmark: 238000 },
  { month: "Mar", value: 248000, benchmark: 235000 },
  { month: "Apr", value: 261000, benchmark: 244000 },
  { month: "May", value: 258000, benchmark: 241000 },
  { month: "Jun", value: 274000, benchmark: 253000 },
  { month: "Jul", value: 289000, benchmark: 261000 },
  { month: "Aug", value: 282000, benchmark: 258000 },
  { month: "Sep", value: 295000, benchmark: 267000 },
  { month: "Oct", value: 312000, benchmark: 276000 },
  { month: "Nov", value: 308000, benchmark: 273000 },
  { month: "Dec", value: 334000, benchmark: 289000 },
]

const stockPrices = [
  { symbol: "AAPL", name: "Apple Inc.", price: 198.45, change: 2.34, shares: 120 },
  { symbol: "GOOGL", name: "Alphabet Inc.", price: 182.67, change: -1.23, shares: 85 },
  { symbol: "MSFT", name: "Microsoft Corp.", price: 425.89, change: 5.67, shares: 45 },
  { symbol: "AMZN", name: "Amazon.com Inc.", price: 178.23, change: 0.89, shares: 60 },
  { symbol: "TSLA", name: "Tesla Inc.", price: 345.12, change: -8.45, shares: 35 },
  { symbol: "NVDA", name: "NVIDIA Corp.", price: 892.34, change: 15.67, shares: 25 },
]

const stats = [
  { label: "Portfolio Value", value: "$334,000", icon: DollarSign, change: "+12.8%", positive: true },
  { label: "Today's P&L", value: "+$4,230", icon: TrendingUp, change: "+1.28%", positive: true },
  { label: "Total Gain", value: "$89,000", icon: TrendingUp, change: "+36.3%", positive: true },
  { label: "Dividend Yield", value: "2.4%", icon: BarChart3, change: "+0.3%", positive: true },
]

export default function StocksDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Stocks Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">Track portfolio performance, stock prices, and market trends.</p>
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
            <CardTitle>Portfolio Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={portfolioData}>
                  <defs>
                    <linearGradient id="portfolioGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--chart-2)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="var(--chart-2)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
                  <YAxis tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
                  <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: "8px", fontSize: 13 }} />
                  <Area type="monotone" dataKey="value" stroke="var(--chart-2)" strokeWidth={2} fill="url(#portfolioGradient)" name="Portfolio" />
                  <Line type="monotone" dataKey="benchmark" stroke="var(--muted-foreground)" strokeWidth={1.5} strokeDasharray="5 5" name="S&P 500" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Sector Allocation</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { sector: "Technology", allocation: 45, value: "$150K" },
                { sector: "Consumer Cyclical", allocation: 20, value: "$67K" },
                { sector: "Healthcare", allocation: 15, value: "$50K" },
                { sector: "Financial", allocation: 12, value: "$40K" },
                { sector: "Other", allocation: 8, value: "$27K" },
              ].map((s) => (
                <div key={s.sector}>
                  <div className="flex items-center justify-between mb-1.5 text-sm">
                    <span>{s.sector}</span>
                    <span className="text-muted-foreground">
                      {s.allocation}% ({s.value})
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-primary transition-all"
                      style={{ width: `${s.allocation}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Holdings</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-left text-muted-foreground">
                <th className="p-3 font-medium">Symbol</th>
                <th className="p-3 font-medium">Name</th>
                <th className="p-3 font-medium">Shares</th>
                <th className="p-3 font-medium">Price</th>
                <th className="p-3 font-medium">Change</th>
                <th className="p-3 font-medium">Value</th>
              </tr>
            </thead>
            <tbody>
              {stockPrices.map((s) => (
                <tr key={s.symbol} className="border-b last:border-0">
                  <td className="p-3 font-medium">{s.symbol}</td>
                  <td className="p-3 text-muted-foreground">{s.name}</td>
                  <td className="p-3">{s.shares}</td>
                  <td className="p-3">${s.price.toFixed(2)}</td>
                  <td className="p-3">
                    <span className={cn("inline-flex items-center gap-0.5 text-xs font-medium", s.change >= 0 ? "text-green-600 dark:text-green-400" : "text-red-500 dark:text-red-400")}>
                      {s.change >= 0 ? <ArrowUp className="size-3" /> : <ArrowDown className="size-3" />}
                      ${Math.abs(s.change).toFixed(2)}
                    </span>
                  </td>
                  <td className="p-3">${(s.price * s.shares).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  )
}
