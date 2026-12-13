"use client"

import {
  DollarSign,
  Users,
  ShoppingCart,
  TrendingUp,
  ArrowUp,
  ArrowDown,
} from "lucide-react"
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

const monthlyRevenue = [
  { month: "Jan", revenue: 28000 },
  { month: "Feb", revenue: 32000 },
  { month: "Mar", revenue: 29000 },
  { month: "Apr", revenue: 35000 },
  { month: "May", revenue: 38000 },
  { month: "Jun", revenue: 36000 },
  { month: "Jul", revenue: 42000 },
  { month: "Aug", revenue: 40000 },
  { month: "Sep", revenue: 45000 },
  { month: "Oct", revenue: 43000 },
  { month: "Nov", revenue: 48000 },
  { month: "Dec", revenue: 45231 },
]

const weeklySales = [
  { day: "Mon", sales: 4200 },
  { day: "Tue", sales: 3800 },
  { day: "Wed", sales: 5100 },
  { day: "Thu", sales: 4600 },
  { day: "Fri", sales: 5400 },
  { day: "Sat", sales: 7200 },
  { day: "Sun", sales: 6100 },
]

const recentOrders = [
  { id: "#ORD-001", customer: "Alice Johnson", product: "Wireless Headphones", status: "Delivered" as const, amount: 129.99 },
  { id: "#ORD-002", customer: "Bob Smith", product: "Smart Watch", status: "Pending" as const, amount: 249.99 },
  { id: "#ORD-003", customer: "Carol White", product: "Laptop Stand", status: "Delivered" as const, amount: 59.99 },
  { id: "#ORD-004", customer: "David Brown", product: "USB-C Hub", status: "Canceled" as const, amount: 34.99 },
  { id: "#ORD-005", customer: "Eve Davis", product: "Mechanical Keyboard", status: "Pending" as const, amount: 89.99 },
  { id: "#ORD-006", customer: "Frank Wilson", product: "Monitor 27\"", status: "Delivered" as const, amount: 399.99 },
]

const statusVariant = {
  Delivered: "default" as const,
  Pending: "secondary" as const,
  Canceled: "destructive" as const,
}

const stats = [
  { label: "Total Revenue", value: "$45,231", icon: DollarSign, change: "+12.5%", positive: true },
  { label: "Active Users", value: "2,350", icon: Users, change: "+8.2%", positive: true },
  { label: "Total Orders", value: "1,423", icon: ShoppingCart, change: "+3.1%", positive: true },
  { label: "Conversion Rate", value: "12.5%", icon: TrendingUp, change: "-0.4%", positive: false },
]

export default function AnalyticsDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Analytics Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Real-time overview of your business performance and key metrics.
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
            <CardTitle>Monthly Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={monthlyRevenue}>
                  <defs>
                    <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="var(--primary)" stopOpacity={0.0} />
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
                  <Area type="monotone" dataKey="revenue" fill="url(#revenueGradient)" stroke="none" />
                  <Line type="monotone" dataKey="revenue" stroke="var(--primary)" strokeWidth={2} dot={{ r: 3 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Weekly Sales</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklySales}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="day" tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
                  <YAxis tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
                  <Tooltip
                    contentStyle={{
                      background: "var(--popover)",
                      border: "1px solid var(--border)",
                      borderRadius: "8px",
                      fontSize: 13,
                    }}
                  />
                  <Bar dataKey="sales" fill="var(--primary)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Orders</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order#</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Product</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentOrders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="font-medium">{order.id}</TableCell>
                  <TableCell>{order.customer}</TableCell>
                  <TableCell>{order.product}</TableCell>
                  <TableCell>
                    <Badge variant={statusVariant[order.status]}>{order.status}</Badge>
                  </TableCell>
                  <TableCell className="text-right">${order.amount.toFixed(2)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
