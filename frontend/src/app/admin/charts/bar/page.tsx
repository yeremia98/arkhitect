"use client"

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const monthlySales = [
  { month: "Jan", sales: 4500 },
  { month: "Feb", sales: 3800 },
  { month: "Mar", sales: 5200 },
  { month: "Apr", sales: 4800 },
  { month: "May", sales: 6100 },
  { month: "Jun", sales: 5600 },
  { month: "Jul", sales: 6800 },
  { month: "Aug", sales: 5900 },
  { month: "Sep", sales: 7200 },
  { month: "Oct", sales: 6500 },
  { month: "Nov", sales: 7800 },
  { month: "Dec", sales: 8500 },
]

const productRevenue = [
  { product: "Electronics", revenue: 45000 },
  { product: "Clothing", revenue: 32000 },
  { product: "Home & Garden", revenue: 28000 },
  { product: "Books", revenue: 22000 },
  { product: "Sports", revenue: 18000 },
]

const stackedSales = [
  { month: "Jan", ProductA: 2400, ProductB: 1600 },
  { month: "Feb", ProductA: 2800, ProductB: 1900 },
  { month: "Mar", ProductA: 3200, ProductB: 2100 },
  { month: "Apr", ProductA: 3000, ProductB: 2400 },
  { month: "May", ProductA: 3600, ProductB: 2800 },
  { month: "Jun", ProductA: 3400, ProductB: 2600 },
  { month: "Jul", ProductA: 4000, ProductB: 3000 },
  { month: "Aug", ProductA: 3800, ProductB: 3200 },
  { month: "Sep", ProductA: 4200, ProductB: 3500 },
  { month: "Oct", ProductA: 3900, ProductB: 3400 },
  { month: "Nov", ProductA: 4500, ProductB: 3800 },
  { month: "Dec", ProductA: 5000, ProductB: 4200 },
]

const tooltipStyle = {
  background: "var(--popover)",
  border: "1px solid var(--border)",
  borderRadius: "8px",
  fontSize: 13,
}

export default function BarChartsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Bar Charts</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Vertical, horizontal, and stacked bar chart examples.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Vertical Bar Chart</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlySales}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
                  <YAxis tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Bar dataKey="sales" fill="var(--chart-1)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Horizontal Bar Chart</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={productRevenue} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis type="number" tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
                  <YAxis type="category" dataKey="product" tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Bar dataKey="revenue" fill="var(--chart-2)" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Stacked Bar Chart</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stackedSales}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
                <YAxis tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
                <Tooltip contentStyle={tooltipStyle} />
                <Legend />
                <Bar dataKey="ProductA" stackId="a" fill="var(--chart-1)" radius={[0, 0, 0, 0]} />
                <Bar dataKey="ProductB" stackId="a" fill="var(--chart-3)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
