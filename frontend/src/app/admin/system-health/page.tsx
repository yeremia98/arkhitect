"use client"

import { useState } from "react"
import {
  HeartPulse,
  Server,
  Database,
  HardDrive,
  Activity,
  Wifi,
  Clock,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  RefreshCw,
  Shield,
  Cpu,
  Thermometer,
  Zap,
  Download,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Switch } from "@/components/ui/switch"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

type ServiceStatus = "operational" | "degraded" | "down"

interface SparkLineProps {
  data: number[]
  color: string
}

function SparkLine({ data, color }: SparkLineProps) {
  return (
    <div className="flex items-end gap-[2px] h-5">
      {data.map((value, i) => (
        <div
          key={i}
          className={cn("w-1.5 rounded-full transition-all", color)}
          style={{ height: `${Math.max(20, value)}%` }}
        />
      ))}
    </div>
  )
}

interface ServiceCardProps {
  name: string
  icon: React.ReactNode
  status: ServiceStatus
  uptime: string
  responseTime: number
  sparkData: number[]
  details?: {
    lastCheck: string
    region: string
    version: string
    connections: number
    errors24h: number
  }
}

function ServiceCard({
  name,
  icon,
  status,
  uptime,
  responseTime,
  sparkData,
  details,
}: ServiceCardProps) {
  const [expanded, setExpanded] = useState(false)

  const statusConfig: Record<ServiceStatus, { label: string; variant: string; dot: string }> = {
    operational: {
      label: "Operational",
      variant: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
      dot: "bg-emerald-500",
    },
    degraded: {
      label: "Degraded",
      variant: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
      dot: "bg-amber-500",
    },
    down: {
      label: "Down",
      variant: "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20",
      dot: "bg-red-500",
    },
  }

  const config = statusConfig[status]

  return (
    <Card
      className={cn(
        "group cursor-pointer transition-all duration-200 hover:shadow-md hover:border-primary/20",
        expanded && "border-primary/30 shadow-md"
      )}
      onClick={() => setExpanded(!expanded)}
    >
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <div
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-lg",
                status === "operational" && "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
                status === "degraded" && "bg-amber-500/10 text-amber-600 dark:text-amber-400",
                status === "down" && "bg-red-500/10 text-red-600 dark:text-red-400"
              )}
            >
              {icon}
            </div>
            <div>
              <h3 className="text-sm font-semibold">{name}</h3>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className={cn("h-1.5 w-1.5 rounded-full", config.dot)} />
                <span className="text-xs text-muted-foreground">{config.label}</span>
              </div>
            </div>
          </div>
          <Badge variant="outline" className={cn("text-[10px] font-medium border", config.variant)}>
            {config.label}
          </Badge>
        </div>

        <div className="flex items-end justify-between mt-4">
          <div className="space-y-1">
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <span>Uptime: <span className="font-medium text-foreground">{uptime}</span></span>
              <span>Latency: <span className="font-medium text-foreground">{responseTime}ms</span></span>
            </div>
            <SparkLine
              data={sparkData}
              color={
                status === "operational"
                  ? "bg-emerald-500"
                  : status === "degraded"
                    ? "bg-amber-500"
                    : "bg-red-500"
              }
            />
          </div>
        </div>

        {expanded && details && (
          <div className="mt-4 pt-4 border-t grid grid-cols-2 gap-3 text-xs">
            <div>
              <span className="text-muted-foreground">Last Check</span>
              <p className="font-medium mt-0.5">{details.lastCheck}</p>
            </div>
            <div>
              <span className="text-muted-foreground">Region</span>
              <p className="font-medium mt-0.5">{details.region}</p>
            </div>
            <div>
              <span className="text-muted-foreground">Version</span>
              <p className="font-medium mt-0.5">{details.version}</p>
            </div>
            <div>
              <span className="text-muted-foreground">Active Connections</span>
              <p className="font-medium mt-0.5">{details.connections.toLocaleString()}</p>
            </div>
            <div className="col-span-2">
              <span className="text-muted-foreground">Errors (24h)</span>
              <p className={cn("font-medium mt-0.5", details.errors24h > 0 ? "text-amber-500" : "")}>
                {details.errors24h}
              </p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

const services: ServiceCardProps[] = [
  {
    name: "Database",
    icon: <Database className="h-5 w-5" />,
    status: "operational",
    uptime: "99.99%",
    responseTime: 12,
    sparkData: [85, 90, 82, 88, 92, 87, 95, 90, 88, 91, 86, 93],
    details: {
      lastCheck: "2 seconds ago",
      region: "us-east-1",
      version: "PostgreSQL 16.2",
      connections: 142,
      errors24h: 0,
    },
  },
  {
    name: "Redis Cache",
    icon: <Zap className="h-5 w-5" />,
    status: "operational",
    uptime: "99.97%",
    responseTime: 3,
    sparkData: [95, 98, 92, 96, 99, 94, 97, 100, 95, 98, 93, 97],
    details: {
      lastCheck: "1 second ago",
      region: "us-east-1",
      version: "Redis 7.2.4",
      connections: 312,
      errors24h: 0,
    },
  },
  {
    name: "Queue Worker",
    icon: <Activity className="h-5 w-5" />,
    status: "degraded",
    uptime: "98.50%",
    responseTime: 245,
    sparkData: [80, 72, 85, 68, 78, 65, 70, 75, 60, 82, 74, 68],
    details: {
      lastCheck: "5 seconds ago",
      region: "us-east-1",
      version: "BullMQ 5.1.0",
      connections: 8,
      errors24h: 23,
    },
  },
  {
    name: "Mail Server",
    icon: <Wifi className="h-5 w-5" />,
    status: "operational",
    uptime: "99.95%",
    responseTime: 180,
    sparkData: [88, 91, 85, 90, 87, 92, 86, 89, 93, 88, 90, 87],
    details: {
      lastCheck: "10 seconds ago",
      region: "us-west-2",
      version: "Postfix 3.8",
      connections: 24,
      errors24h: 2,
    },
  },
  {
    name: "File Storage",
    icon: <HardDrive className="h-5 w-5" />,
    status: "operational",
    uptime: "99.98%",
    responseTime: 45,
    sparkData: [90, 88, 92, 87, 91, 89, 93, 86, 90, 94, 88, 91],
    details: {
      lastCheck: "3 seconds ago",
      region: "us-east-1",
      version: "MinIO 2024.03",
      connections: 56,
      errors24h: 0,
    },
  },
  {
    name: "API Gateway",
    icon: <Server className="h-5 w-5" />,
    status: "operational",
    uptime: "99.96%",
    responseTime: 28,
    sparkData: [92, 88, 95, 90, 87, 93, 89, 96, 91, 88, 94, 90],
    details: {
      lastCheck: "1 second ago",
      region: "us-east-1",
      version: "Kong 3.6.0",
      connections: 1240,
      errors24h: 5,
    },
  },
  {
    name: "Web Server",
    icon: <HeartPulse className="h-5 w-5" />,
    status: "operational",
    uptime: "99.99%",
    responseTime: 18,
    sparkData: [94, 96, 92, 95, 93, 97, 91, 96, 94, 98, 92, 95],
    details: {
      lastCheck: "1 second ago",
      region: "us-east-1",
      version: "Nginx 1.25.4",
      connections: 834,
      errors24h: 0,
    },
  },
  {
    name: "Backup Service",
    icon: <Shield className="h-5 w-5" />,
    status: "operational",
    uptime: "100.00%",
    responseTime: 320,
    sparkData: [100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100],
    details: {
      lastCheck: "60 seconds ago",
      region: "us-west-2",
      version: "v2.1.0",
      connections: 2,
      errors24h: 0,
    },
  },
]

interface ResourceUsageProps {
  label: string
  icon: React.ReactNode
  percentage: number
  used: string
  total: string
  color: string
}

function ResourceCard({ label, icon, percentage, used, total, color }: ResourceUsageProps) {
  return (
    <Card>
      <CardContent className="p-5">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className={cn("flex h-8 w-8 items-center justify-center rounded-lg", color)}>
              {icon}
            </div>
            <h3 className="text-sm font-semibold">{label}</h3>
          </div>
          <span className={cn(
            "text-2xl font-bold tabular-nums",
            percentage >= 85 ? "text-red-500" : percentage >= 70 ? "text-amber-500" : "text-emerald-500"
          )}>
            {percentage}%
          </span>
        </div>
        <Progress
          value={percentage}
          className={cn(
            "h-2",
            percentage >= 85 ? "[&>div]:bg-red-500" : percentage >= 70 ? "[&>div]:bg-amber-500" : "[&>div]:bg-emerald-500"
          )}
        />
        <div className="flex justify-between mt-2 text-xs text-muted-foreground">
          <span>Used: <span className="font-medium text-foreground">{used}</span></span>
          <span>Total: <span className="font-medium text-foreground">{total}</span></span>
        </div>
      </CardContent>
    </Card>
  )
}

const queueData = [
  { name: "email-notifications", pending: 23, processed: 1452, failed: 2, oldestAge: "4m 12s", workerStatus: "active" },
  { name: "image-processing", pending: 8, processed: 876, failed: 0, oldestAge: "1m 34s", workerStatus: "active" },
  { name: "report-generation", pending: 156, processed: 234, failed: 5, oldestAge: "12m 05s", workerStatus: "active" },
  { name: "webhook-delivery", pending: 3, processed: 3210, failed: 1, oldestAge: "0m 28s", workerStatus: "active" },
  { name: "data-export", pending: 0, processed: 89, failed: 0, oldestAge: "-", workerStatus: "idle" },
  { name: "cleanup-tasks", pending: 12, processed: 567, failed: 0, oldestAge: "2m 45s", workerStatus: "active" },
]

const backupData = [
  { date: "2026-07-19 03:00 AM", size: "2.4 GB", status: "success" as const },
  { date: "2026-07-18 03:00 AM", size: "2.3 GB", status: "success" as const },
  { date: "2026-07-17 03:00 AM", size: "2.3 GB", status: "success" as const },
  { date: "2026-07-16 03:00 AM", size: "2.2 GB", status: "failed" as const },
  { date: "2026-07-15 03:00 AM", size: "2.1 GB", status: "success" as const },
  { date: "2026-07-14 03:00 AM", size: "2.1 GB", status: "success" as const },
]

export default function SystemHealthPage() {
  const [autoRefresh, setAutoRefresh] = useState(false)

  const operationalCount = services.filter((s) => s.status === "operational").length
  const degradedCount = services.filter((s) => s.status === "degraded").length
  const downCount = services.filter((s) => s.status === "down").length
  const allOperational = downCount === 0 && degradedCount === 0

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">System Health</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Monitor system services and performance
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span className="text-xs">Auto-refresh</span>
            <Switch checked={autoRefresh} onCheckedChange={setAutoRefresh} />
          </div>
          <Button variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh All
          </Button>
        </div>
      </div>

      <Card
        className={cn(
          "border-l-4",
          allOperational
            ? "border-l-emerald-500 bg-emerald-500/5"
            : downCount > 0
              ? "border-l-red-500 bg-red-500/5"
              : "border-l-amber-500 bg-amber-500/5"
        )}
      >
        <CardContent className="p-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {allOperational ? (
                <CheckCircle2 className="h-6 w-6 text-emerald-500" />
              ) : downCount > 0 ? (
                <XCircle className="h-6 w-6 text-red-500" />
              ) : (
                <AlertTriangle className="h-6 w-6 text-amber-500" />
              )}
              <div>
                <h2 className="text-lg font-semibold">
                  {allOperational
                    ? "All Systems Operational"
                    : downCount > 0
                      ? "System Outage Detected"
                      : "Partial System Degradation"}
                </h2>
                <p className="text-sm text-muted-foreground mt-0.5">
                  {allOperational
                    ? "All services are running smoothly with no issues detected."
                    : `Operational: ${operationalCount} | Degraded: ${degradedCount} | Down: ${downCount}`}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Clock className="h-3.5 w-3.5" />
              Last updated: 3 seconds ago
            </div>
          </div>
        </CardContent>
      </Card>

      <div>
        <h2 className="text-lg font-semibold mb-3">Service Status</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map((service) => (
            <ServiceCard key={service.name} {...service} />
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-lg font-semibold mb-3">Resource Usage</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <ResourceCard
            label="CPU"
            icon={<Cpu className="h-4 w-4" />}
            percentage={67}
            used="5.4 cores"
            total="8 cores"
            color="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
          />
          <ResourceCard
            label="Memory"
            icon={<Thermometer className="h-4 w-4" />}
            percentage={74}
            used="11.8 GB"
            total="16 GB"
            color="bg-amber-500/10 text-amber-600 dark:text-amber-400"
          />
          <ResourceCard
            label="Disk"
            icon={<HardDrive className="h-4 w-4" />}
            percentage={52}
            used="208 GB"
            total="400 GB"
            color="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
          />
        </div>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">Queue Status</CardTitle>
            <Badge variant="outline" className="text-xs">
              <Activity className="h-3 w-3 mr-1" />
              {queueData.reduce((sum, q) => sum + q.pending, 0)} pending jobs
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Queue Name</TableHead>
                <TableHead className="text-right">Pending</TableHead>
                <TableHead className="text-right">Processed (24h)</TableHead>
                <TableHead className="text-right">Failed</TableHead>
                <TableHead>Oldest Job</TableHead>
                <TableHead>Worker Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {queueData.map((queue) => (
                <TableRow key={queue.name}>
                  <TableCell className="font-medium font-mono text-sm">{queue.name}</TableCell>
                  <TableCell className="text-right">
                    <span className={cn(
                      "tabular-nums",
                      queue.pending > 100 ? "text-amber-500 font-semibold" : ""
                    )}>
                      {queue.pending.toLocaleString()}
                    </span>
                  </TableCell>
                  <TableCell className="text-right tabular-nums">{queue.processed.toLocaleString()}</TableCell>
                  <TableCell className="text-right">
                    <span className={cn(
                      "tabular-nums",
                      queue.failed > 0 ? "text-red-500 font-semibold" : "text-muted-foreground"
                    )}>
                      {queue.failed}
                    </span>
                  </TableCell>
                  <TableCell className="text-muted-foreground text-sm">{queue.oldestAge}</TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={cn(
                        "text-[10px] border",
                        queue.workerStatus === "active"
                          ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20"
                          : "bg-muted text-muted-foreground border-border"
                      )}
                    >
                      <span className={cn(
                        "h-1.5 w-1.5 rounded-full mr-1.5",
                        queue.workerStatus === "active" ? "bg-emerald-500" : "bg-muted-foreground"
                      )} />
                      {queue.workerStatus}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">Recent Backups</CardTitle>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export All
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {backupData.map((backup, i) => (
              <div
                key={i}
                className={cn(
                  "flex items-center justify-between p-3 rounded-lg border transition-colors",
                  "hover:bg-muted/50"
                )}
              >
                <div className="flex items-center gap-3">
                  {backup.status === "success" ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                  ) : (
                    <XCircle className="h-4 w-4 text-red-500 shrink-0" />
                  )}
                  <div>
                    <p className="text-sm font-medium">{backup.date}</p>
                    <p className="text-xs text-muted-foreground">{backup.size}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge
                    variant="outline"
                    className={cn(
                      "text-[10px] border",
                      backup.status === "success"
                        ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20"
                        : "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20"
                    )}
                  >
                    {backup.status === "success" ? "Success" : "Failed"}
                  </Badge>
                  <Button variant="ghost" size="sm" className="h-8 px-2">
                    <Download className="h-3.5 w-3.5" />
                  </Button>
                  {backup.status === "success" && (
                    <Button variant="ghost" size="sm" className="h-8 px-2 text-muted-foreground">
                      Restore
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
