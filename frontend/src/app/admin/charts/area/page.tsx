"use client"

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const splineData = [
  { month: "Jan", value: 4000 },
  { month: "Feb", value: 3000 },
  { month: "Mar", value: 5500 },
  { month: "Apr", value: 4800 },
  { month: "May", value: 6000 },
  { month: "Jun", value: 5200 },
  { month: "Jul", value: 6500 },
  { month: "Aug", value: 5800 },
  { month: "Sep", value: 7200 },
  { month: "Oct", value: 6800 },
  { month: "Nov", value: 8000 },
  { month: "Dec", value: 7500 },
]

const stackedData = [
  { month: "Q1", ProductA: 4000, ProductB: 2400, ProductC: 1600 },
  { month: "Q2", ProductA: 5000, ProductB: 3200, ProductC: 2000 },
  { month: "Q3", ProductA: 6000, ProductB: 3800, ProductC: 2400 },
  { month: "Q4", ProductA: 7500, ProductB: 4500, ProductC: 3000 },
]

const tooltipStyle = {
  background: "var(--popover)",
  border: "1px solid var(--border)",
  borderRadius: "8px",
  fontSize: 13,
}

export default function AreaChartsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Area Charts</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Spline area chart with gradient and stacked area chart.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Spline Area Chart</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={splineData}>
                <defs>
                  <linearGradient id="splineGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--chart-1)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="var(--chart-1)" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
                <YAxis tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
                <Tooltip contentStyle={tooltipStyle} />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="var(--chart-1)"
                  strokeWidth={2}
                  fill="url(#splineGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Stacked Area Chart</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={stackedData}>
                <defs>
                  <linearGradient id="stackA" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--chart-1)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="var(--chart-1)" stopOpacity={0.0} />
                  </linearGradient>
                  <linearGradient id="stackB" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--chart-2)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="var(--chart-2)" stopOpacity={0.0} />
                  </linearGradient>
                  <linearGradient id="stackC" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--chart-3)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="var(--chart-3)" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
                <YAxis tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
                <Tooltip contentStyle={tooltipStyle} />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="ProductC"
                  stackId="1"
                  stroke="var(--chart-3)"
                  fill="url(#stackC)"
                />
                <Area
                  type="monotone"
                  dataKey="ProductB"
                  stackId="1"
                  stroke="var(--chart-2)"
                  fill="url(#stackB)"
                />
                <Area
                  type="monotone"
                  dataKey="ProductA"
                  stackId="1"
                  stroke="var(--chart-1)"
                  fill="url(#stackA)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
