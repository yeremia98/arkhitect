"use client"

import { Package, Truck, Clock, CheckCircle2, ArrowUp, ArrowDown } from "lucide-react"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from "recharts"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

const shipmentsData = [
  { month: "Jan", delivered: 420, pending: 85, delayed: 32 },
  { month: "Feb", delivered: 450, pending: 72, delayed: 28 },
  { month: "Mar", delivered: 480, pending: 90, delayed: 35 },
  { month: "Apr", delivered: 510, pending: 68, delayed: 25 },
  { month: "May", delivered: 490, pending: 75, delayed: 30 },
  { month: "Jun", delivered: 540, pending: 82, delayed: 22 },
  { month: "Jul", delivered: 580, pending: 78, delayed: 28 },
  { month: "Aug", delivered: 610, pending: 95, delayed: 20 },
  { month: "Sep", delivered: 590, pending: 70, delayed: 24 },
  { month: "Oct", delivered: 630, pending: 85, delayed: 18 },
  { month: "Nov", delivered: 670, pending: 92, delayed: 15 },
  { month: "Dec", delivered: 720, pending: 88, delayed: 12 },
]

const fleetStatus = [
  { name: "On Route", value: 34, color: "var(--chart-2)" },
  { name: "Available", value: 18, color: "var(--chart-3)" },
  { name: "Maintenance", value: 8, color: "var(--chart-4)" },
]

const recentShipments = [
  { id: "SHP-1234", destination: "New York, NY", status: "In Transit" as const, eta: "2h 15m", priority: "High" as const },
  { id: "SHP-1235", destination: "Los Angeles, CA", status: "Delivered" as const, eta: "-", priority: "Normal" as const },
  { id: "SHP-1236", destination: "Chicago, IL", status: "Delayed" as const, eta: "4h 30m", priority: "High" as const },
  { id: "SHP-1237", destination: "Houston, TX", status: "In Transit" as const, eta: "5h 45m", priority: "Normal" as const },
  { id: "SHP-1238", destination: "Miami, FL", status: "Pending" as const, eta: "-", priority: "Low" as const },
]

const statusVariant = {
  "In Transit": "default" as const,
  Delivered: "secondary" as const,
  Delayed: "destructive" as const,
  Pending: "outline" as const,
}

const priorityVariant = {
  High: "destructive" as const,
  Normal: "default" as const,
  Low: "secondary" as const,
}

const stats = [
  { label: "Total Shipments", value: "6,890", icon: Package, change: "+8.3%", positive: true },
  { label: "In Transit", value: "342", icon: Truck, change: "+12.1%", positive: true },
  { label: "On-Time Delivery", value: "94.2%", icon: Clock, change: "+2.4%", positive: true },
  { label: "Completed", value: "6,120", icon: CheckCircle2, change: "+7.8%", positive: true },
]

export default function LogisticsDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Logistics Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">Oversee fleet operations, shipment tracking, and delivery metrics.</p>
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
            <CardTitle>Monthly Shipments</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={shipmentsData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
                  <YAxis tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
                  <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: "8px", fontSize: 13 }} />
                  <Bar dataKey="delivered" fill="var(--chart-2)" radius={[4, 4, 0, 0]} name="Delivered" />
                  <Bar dataKey="pending" fill="var(--chart-3)" radius={[4, 4, 0, 0]} name="Pending" />
                  <Bar dataKey="delayed" fill="var(--chart-4)" radius={[4, 4, 0, 0]} name="Delayed" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Fleet Status</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center">
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={fleetStatus} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={4} dataKey="value" strokeWidth={0}>
                    {fleetStatus.map((entry) => <Cell key={entry.name} fill={entry.color} />)}
                  </Pie>
                  <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: "8px", fontSize: 13 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex flex-wrap justify-center gap-4 mt-2">
              {fleetStatus.map((f) => (
                <div key={f.name} className="flex items-center gap-2 text-xs">
                  <span className="size-3 rounded-sm" style={{ background: f.color }} />
                  <span className="text-muted-foreground">{f.name}</span>
                  <span className="font-medium">{f.value}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Shipments</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-left text-muted-foreground">
                <th className="p-3 font-medium">ID</th>
                <th className="p-3 font-medium">Destination</th>
                <th className="p-3 font-medium">Status</th>
                <th className="p-3 font-medium">ETA</th>
                <th className="p-3 font-medium">Priority</th>
              </tr>
            </thead>
            <tbody>
              {recentShipments.map((s) => (
                <tr key={s.id} className="border-b last:border-0">
                  <td className="p-3 font-medium">{s.id}</td>
                  <td className="p-3 text-muted-foreground">{s.destination}</td>
                  <td className="p-3"><Badge variant={statusVariant[s.status]}>{s.status}</Badge></td>
                  <td className="p-3">{s.eta}</td>
                  <td className="p-3"><Badge variant={priorityVariant[s.priority]}>{s.priority}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  )
}
