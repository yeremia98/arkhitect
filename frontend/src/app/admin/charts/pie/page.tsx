"use client"

import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const browserData = [
  { name: "Chrome", value: 45 },
  { name: "Firefox", value: 20 },
  { name: "Safari", value: 18 },
  { name: "Edge", value: 12 },
  { name: "Others", value: 5 },
]

const trafficData = [
  { name: "Organic Search", value: 35 },
  { name: "Direct", value: 25 },
  { name: "Social Media", value: 20 },
  { name: "Referral", value: 12 },
  { name: "Email", value: 8 },
]

const COLORS1 = ["var(--chart-1)", "var(--chart-2)", "var(--chart-3)", "var(--chart-4)", "var(--chart-5)"]
const COLORS2 = ["#3758f9", "#10b981", "#f59e0b", "#8b5cf6", "#ef4444"]

const tooltipStyle = {
  background: "var(--popover)",
  border: "1px solid var(--border)",
  borderRadius: "8px",
  fontSize: 13,
}

export default function PieChartsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Pie & Donut Charts</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Pie chart and donut chart examples with legends.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Pie Chart - Browser Usage</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={browserData}
                    cx="50%"
                    cy="50%"
                    labelLine
                    label={({ name, value }: { name?: string; value?: number }) => `${name} ${value}%`}
                    outerRadius={100}
                    dataKey="value"
                  >
                    {browserData.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS1[index % COLORS1.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={tooltipStyle} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Donut Chart - Traffic Sources</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={trafficData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    dataKey="value"
                  >
                    {trafficData.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS2[index % COLORS2.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={tooltipStyle} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
              <div className="-mt-44 flex flex-col items-center">
                <span className="text-2xl font-bold">100%</span>
                <span className="text-xs text-muted-foreground">Total Traffic</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
