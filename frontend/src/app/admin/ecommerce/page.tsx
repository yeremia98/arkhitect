"use client"

import { DollarSign, ShoppingCart, Package, Users, ArrowUp, ArrowDown } from "lucide-react"
import {
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { cn } from "@/lib/utils"

const revenueData = [
  { month: "Jan", revenue: 40000, profit: 12000 },
  { month: "Feb", revenue: 45000, profit: 14000 },
  { month: "Mar", revenue: 42000, profit: 13000 },
  { month: "Apr", revenue: 48000, profit: 15000 },
  { month: "May", revenue: 52000, profit: 17000 },
  { month: "Jun", revenue: 49000, profit: 16000 },
  { month: "Jul", revenue: 55000, profit: 18000 },
  { month: "Aug", revenue: 53000, profit: 17500 },
  { month: "Sep", revenue: 58000, profit: 19000 },
  { month: "Oct", revenue: 62000, profit: 21000 },
  { month: "Nov", revenue: 65000, profit: 22000 },
  { month: "Dec", revenue: 87432, profit: 31000 },
]

const trafficSources = [
  { name: "Direct", value: 35, color: "var(--chart-1)" },
  { name: "Organic", value: 28, color: "var(--chart-2)" },
  { name: "Referral", value: 22, color: "var(--chart-3)" },
  { name: "Social", value: 15, color: "var(--chart-4)" },
]

const topProducts = [
  { name: "Wireless Headphones Pro", category: "Electronics", price: 199.99, stock: 342, status: "In Stock" as const },
  { name: "Smart Fitness Watch", category: "Wearables", price: 299.99, stock: 128, status: "Low Stock" as const },
  { name: "Organic Cotton T-Shirt", category: "Apparel", price: 34.99, stock: 890, status: "In Stock" as const },
  { name: "Stainless Steel Bottle", category: "Home", price: 24.99, stock: 0, status: "Out of Stock" as const },
  { name: "Bluetooth Speaker Mini", category: "Electronics", price: 49.99, stock: 215, status: "In Stock" as const },
]

const stockVariant = {
  "In Stock": "default" as const,
  "Low Stock": "secondary" as const,
  "Out of Stock": "destructive" as const,
}

const stats = [
  { label: "Total Sales", value: "$87,432", icon: DollarSign, change: "+15.3%", positive: true },
  { label: "Orders", value: "2,341", icon: ShoppingCart, change: "+7.8%", positive: true },
  { label: "Products", value: "1,245", icon: Package, change: "+2.1%", positive: true },
  { label: "Customers", value: "8,932", icon: Users, change: "+11.4%", positive: true },
]

export default function ECommerceDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">E-Commerce Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Track your online store performance, sales, and customer insights.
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
            <CardTitle>Revenue vs Profit</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueData}>
                  <defs>
                    <linearGradient id="revenueGradient2" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="profitGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--chart-3)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="var(--chart-3)" stopOpacity={0} />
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
                  <Area type="monotone" dataKey="revenue" stroke="var(--primary)" strokeWidth={2} fill="url(#revenueGradient2)" />
                  <Area type="monotone" dataKey="profit" stroke="var(--chart-3)" strokeWidth={2} fill="url(#profitGradient)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Traffic Sources</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center">
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={trafficSources}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={4}
                    dataKey="value"
                    strokeWidth={0}
                  >
                    {trafficSources.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      background: "var(--popover)",
                      border: "1px solid var(--border)",
                      borderRadius: "8px",
                      fontSize: 13,
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex flex-wrap justify-center gap-4 mt-2">
              {trafficSources.map((source) => (
                <div key={source.name} className="flex items-center gap-2 text-xs">
                  <span className="size-3 rounded-sm" style={{ background: source.color }} />
                  <span className="text-muted-foreground">{source.name}</span>
                  <span className="font-medium">{source.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Top Products</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Product Name</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Stock</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {topProducts.map((product) => (
                <TableRow key={product.name}>
                  <TableCell className="font-medium">{product.name}</TableCell>
                  <TableCell>{product.category}</TableCell>
                  <TableCell>${product.price.toFixed(2)}</TableCell>
                  <TableCell>{product.stock}</TableCell>
                  <TableCell>
                    <Badge variant={stockVariant[product.status]}>{product.status}</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
