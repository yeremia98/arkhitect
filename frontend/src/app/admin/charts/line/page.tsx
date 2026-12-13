"use client"

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const monthlyData = [
  { month: "Jan", Revenue: 4000, Profit: 2400, Expenses: 1600 },
  { month: "Feb", Revenue: 3000, Profit: 1398, Expenses: 1602 },
  { month: "Mar", Revenue: 5000, Profit: 3800, Expenses: 1200 },
  { month: "Apr", Revenue: 4780, Profit: 3908, Expenses: 872 },
  { month: "May", Revenue: 5890, Profit: 4800, Expenses: 1090 },
  { month: "Jun", Revenue: 6390, Profit: 3800, Expenses: 2590 },
  { month: "Jul", Revenue: 5490, Profit: 4300, Expenses: 1190 },
  { month: "Aug", Revenue: 6200, Profit: 5100, Expenses: 1100 },
  { month: "Sep", Revenue: 7100, Profit: 5600, Expenses: 1500 },
  { month: "Oct", Revenue: 6800, Profit: 5200, Expenses: 1600 },
  { month: "Nov", Revenue: 7500, Profit: 6100, Expenses: 1400 },
  { month: "Dec", Revenue: 8200, Profit: 6500, Expenses: 1700 },
]

const dashedData = [
  { month: "Jan", value: 1000 },
  { month: "Feb", value: 1500 },
  { month: "Mar", value: 1200 },
  { month: "Apr", value: 1800 },
  { month: "May", value: 1600 },
  { month: "Jun", value: 2100 },
  { month: "Jul", value: 1900 },
  { month: "Aug", value: 2400 },
  { month: "Sep", value: 2200 },
  { month: "Oct", value: 2700 },
  { month: "Nov", value: 2500 },
  { month: "Dec", value: 3000 },
]

const tooltipStyle = {
  background: "var(--popover)",
  border: "1px solid var(--border)",
  borderRadius: "8px",
  fontSize: 13,
}

export default function LineChartsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Line Charts</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Multi-series and dashed line chart examples.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Multi-series Line Chart</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
                <YAxis tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
                <Tooltip contentStyle={tooltipStyle} />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="Revenue"
                  stroke="var(--chart-1)"
                  strokeWidth={2}
                  dot={{ r: 3 }}
                />
                <Line
                  type="monotone"
                  dataKey="Profit"
                  stroke="var(--chart-2)"
                  strokeWidth={2}
                  dot={{ r: 3 }}
                />
                <Line
                  type="monotone"
                  dataKey="Expenses"
                  stroke="var(--chart-3)"
                  strokeWidth={2}
                  dot={{ r: 3 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Dashed Line Chart</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={dashedData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
                <YAxis tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
                <Tooltip contentStyle={tooltipStyle} />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="var(--chart-4)"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={{ r: 3 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
