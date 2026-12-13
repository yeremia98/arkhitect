"use client"

import { Brain, Zap, Users, Cpu, ArrowUp, ArrowDown } from "lucide-react"
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, LineChart, Line } from "recharts"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

const requestsData = [
  { month: "Jan", requests: 125000, tokens: 45000000, latency: 245 },
  { month: "Feb", requests: 145000, tokens: 52000000, latency: 238 },
  { month: "Mar", requests: 168000, tokens: 61000000, latency: 232 },
  { month: "Apr", requests: 192000, tokens: 69000000, latency: 228 },
  { month: "May", requests: 215000, tokens: 78000000, latency: 225 },
  { month: "Jun", requests: 248000, tokens: 89000000, latency: 220 },
  { month: "Jul", requests: 275000, tokens: 99000000, latency: 218 },
  { month: "Aug", requests: 305000, tokens: 110000000, latency: 215 },
  { month: "Sep", requests: 335000, tokens: 121000000, latency: 212 },
  { month: "Oct", requests: 368000, tokens: 133000000, latency: 208 },
  { month: "Nov", requests: 402000, tokens: 145000000, latency: 205 },
  { month: "Dec", requests: 445000, tokens: 160000000, latency: 200 },
]

const modelPerformance = [
  { model: "GPT-4", accuracy: 97.2, requests: 182000, cost: 0.042 },
  { model: "GPT-3.5", accuracy: 92.8, requests: 128000, cost: 0.015 },
  { model: "Claude 3", accuracy: 96.5, requests: 85000, cost: 0.038 },
  { model: "Llama 3", accuracy: 91.4, requests: 42000, cost: 0.008 },
  { model: "Mistral", accuracy: 89.7, requests: 18000, cost: 0.006 },
]

const stats = [
  { label: "Total Requests", value: "3.23M", icon: Brain, change: "+18.5%", positive: true },
  { label: "Tokens Processed", value: "1.16B", icon: Cpu, change: "+22.3%", positive: true },
  { label: "Active Users", value: "24,580", icon: Users, change: "+15.1%", positive: true },
  { label: "Avg Latency", value: "200ms", icon: Zap, change: "-8.2%", positive: true },
]

export default function AIDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">AI Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">Monitor model performance, token usage, and API metrics across all AI services.</p>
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
            <CardTitle>API Requests & Tokens</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={requestsData}>
                  <defs>
                    <linearGradient id="tokensGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
                  <YAxis tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
                  <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: "8px", fontSize: 13 }} />
                  <Area type="monotone" dataKey="tokens" stroke="var(--primary)" strokeWidth={2} fill="url(#tokensGradient)" name="Tokens" />
                  <Line type="monotone" dataKey="requests" stroke="var(--chart-2)" strokeWidth={2} name="Requests" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Model Comparison</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-5">
              {modelPerformance.map((m) => (
                <div key={m.model}>
                  <div className="flex items-center justify-between mb-1.5 text-sm">
                    <span className="font-medium">{m.model}</span>
                    <span className="text-muted-foreground">{m.accuracy}% accuracy</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-muted">
                    <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${m.accuracy}%` }} />
                  </div>
                  <div className="flex justify-between text-xs text-muted-foreground mt-1">
                    <span>{m.requests.toLocaleString()} requests</span>
                    <span>${m.cost}/1K tokens</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Model Usage Breakdown</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-left text-muted-foreground">
                <th className="p-3 font-medium">Model</th>
                <th className="p-3 font-medium">Accuracy</th>
                <th className="p-3 font-medium">Requests</th>
                <th className="p-3 font-medium">Cost per 1K Tokens</th>
                <th className="p-3 font-medium">Monthly Cost</th>
              </tr>
            </thead>
            <tbody>
              {modelPerformance.map((m) => (
                <tr key={m.model} className="border-b last:border-0">
                  <td className="p-3 font-medium">{m.model}</td>
                  <td className="p-3">
                    <span className={cn("font-medium", m.accuracy >= 95 ? "text-green-600 dark:text-green-400" : m.accuracy >= 90 ? "text-yellow-600 dark:text-yellow-400" : "text-red-500 dark:text-red-400")}>
                      {m.accuracy}%
                    </span>
                  </td>
                  <td className="p-3">{m.requests.toLocaleString()}</td>
                  <td className="p-3">${m.cost.toFixed(3)}</td>
                  <td className="p-3">${(m.requests * m.cost / 1000 * 30).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  )
}
