"use client"

import { Megaphone, Mail, MousePointerClick, TrendingUp, ArrowUp, ArrowDown } from "lucide-react"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
} from "recharts"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

const campaignData = [
  { month: "Jul", impressions: 12000, clicks: 2400, conversions: 180 },
  { month: "Aug", impressions: 15000, clicks: 3100, conversions: 220 },
  { month: "Sep", impressions: 18000, clicks: 3600, conversions: 280 },
  { month: "Oct", impressions: 22000, clicks: 4200, conversions: 340 },
  { month: "Nov", impressions: 28000, clicks: 5100, conversions: 410 },
  { month: "Dec", impressions: 35000, clicks: 6800, conversions: 520 },
]

const channelData = [
  { channel: "Email", reach: 45000, engagement: 12000 },
  { channel: "Social", reach: 78000, engagement: 23000 },
  { channel: "Search", reach: 92000, engagement: 18000 },
  { channel: "Display", reach: 34000, engagement: 8500 },
  { channel: "Video", reach: 56000, engagement: 19000 },
  { channel: "Referral", reach: 28000, engagement: 9500 },
]

const stats = [
  { label: "Campaigns", value: "12", icon: Megaphone, change: "+2", positive: true },
  { label: "Email Open Rate", value: "45.2%", icon: Mail, change: "+5.8%", positive: true },
  { label: "Click Rate", value: "22.8%", icon: MousePointerClick, change: "-1.2%", positive: false },
  { label: "ROI", value: "320%", icon: TrendingUp, change: "+42%", positive: true },
]

export default function MarketingDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Marketing &amp; Sales Performance</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Monitor campaign effectiveness and channel performance.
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

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Campaign Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={campaignData}>
                  <defs>
                    <linearGradient id="clicksGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--chart-2)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="var(--chart-2)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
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
                  <Line type="monotone" dataKey="impressions" stroke="var(--chart-1)" strokeWidth={2} dot={{ r: 3 }} name="Impressions" />
                  <Area type="monotone" dataKey="clicks" fill="url(#clicksGradient)" stroke="none" />
                  <Line type="monotone" dataKey="clicks" stroke="var(--chart-2)" strokeWidth={2} dot={{ r: 3 }} name="Clicks" />
                  <Line type="monotone" dataKey="conversions" stroke="var(--chart-3)" strokeWidth={2} dot={{ r: 3 }} name="Conversions" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Marketing Channels</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={channelData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="channel" tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
                  <YAxis tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
                  <Tooltip
                    contentStyle={{
                      background: "var(--popover)",
                      border: "1px solid var(--border)",
                      borderRadius: "8px",
                      fontSize: 13,
                    }}
                  />
                  <Bar dataKey="reach" name="Reach" fill="var(--chart-1)" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="engagement" name="Engagement" fill="var(--chart-4)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
