"use client"

import { useState } from "react"
import {
  Webhook,
  Plus,
  Trash2,
  Check,
  X,
  Clock,
  RefreshCw,
  Copy,
  ExternalLink,
  Activity,
  AlertCircle,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

const AVAILABLE_EVENTS = [
  { id: "user.created", label: "user.created" },
  { id: "user.updated", label: "user.updated" },
  { id: "user.deleted", label: "user.deleted" },
  { id: "invoice.created", label: "invoice.created" },
  { id: "invoice.paid", label: "invoice.paid" },
  { id: "invoice.overdue", label: "invoice.overdue" },
  { id: "order.created", label: "order.created" },
  { id: "order.shipped", label: "order.shipped" },
  { id: "order.delivered", label: "order.delivered" },
  { id: "payment.received", label: "payment.received" },
  { id: "payment.failed", label: "payment.failed" },
  { id: "subscription.created", label: "subscription.created" },
  { id: "subscription.cancelled", label: "subscription.cancelled" },
]

interface WebhookEndpoint {
  id: string
  name: string
  url: string
  secret: string
  events: string[]
  active: boolean
  lastDeliveryStatus: "success" | "failed" | "pending" | null
  lastDeliveryAt: string | null
  totalDeliveries: number
  failedDeliveries: number
}

interface DeliveryLog {
  id: string
  webhookId: string
  webhookName: string
  event: string
  status: "success" | "failed" | "pending"
  responseCode: number | null
  attempt: number
  timestamp: string
  requestBody: string
  responseBody: string
}

function generateSecret(): string {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"
  let result = "whsec_"
  for (let i = 0; i < 32; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return result
}

const initialEndpoints: WebhookEndpoint[] = [
  {
    id: "wh_1",
    name: "Payment Processor",
    url: "https://api.example.com/webhooks/payments",
    secret: "whsec_aB3kL9xM2pQ7wR4tY8nV1cF6hJ0sD5gE",
    events: ["invoice.paid", "payment.received", "payment.failed"],
    active: true,
    lastDeliveryStatus: "success",
    lastDeliveryAt: "2026-07-19T10:32:00Z",
    totalDeliveries: 1247,
    failedDeliveries: 12,
  },
  {
    id: "wh_2",
    name: "User Analytics",
    url: "https://analytics.internal.io/hooks/ingest",
    secret: "whsec_Xy7mN4bV2kP9qW3rT6eU0aS5dF8gH1jL",
    events: ["user.created", "user.updated", "user.deleted"],
    active: true,
    lastDeliveryStatus: "success",
    lastDeliveryAt: "2026-07-19T10:28:00Z",
    totalDeliveries: 832,
    failedDeliveries: 3,
  },
  {
    id: "wh_3",
    name: "Slack Notifications",
    url: "https://hooks.slack.com/services/T00/B00/xxxx",
    secret: "whsec_Qw5eR8tY1uI4oP7aS0dF3gH6jK9lM2nB",
    events: ["invoice.created", "invoice.overdue", "order.shipped"],
    active: true,
    lastDeliveryStatus: "failed",
    lastDeliveryAt: "2026-07-19T09:15:00Z",
    totalDeliveries: 564,
    failedDeliveries: 45,
  },
  {
    id: "wh_4",
    name: "Inventory Sync",
    url: "https://warehouse.example.com/api/sync",
    secret: "whsec_Cv4bN7mX0kQ3wE6rT9yU2aS5dF8gH1jK",
    events: ["order.created", "order.delivered"],
    active: false,
    lastDeliveryStatus: null,
    lastDeliveryAt: null,
    totalDeliveries: 0,
    failedDeliveries: 0,
  },
  {
    id: "wh_5",
    name: "CRM Integration",
    url: "https://crm.company.com/webhook/receive",
    secret: "whsec_Lp8oI5uY2tR7eW0qA3sD6fG9hJ1kM4nB",
    events: ["user.created", "subscription.created", "subscription.cancelled"],
    active: true,
    lastDeliveryStatus: "success",
    lastDeliveryAt: "2026-07-19T10:05:00Z",
    totalDeliveries: 421,
    failedDeliveries: 8,
  },
]

const initialLogs: DeliveryLog[] = [
  {
    id: "dl_1",
    webhookId: "wh_1",
    webhookName: "Payment Processor",
    event: "invoice.paid",
    status: "success",
    responseCode: 200,
    attempt: 1,
    timestamp: "2026-07-19T10:32:00Z",
    requestBody: JSON.stringify(
      {
        event: "invoice.paid",
        data: {
          invoice_id: "inv_9k2m4n",
          amount: 299.99,
          currency: "USD",
          paid_at: "2026-07-19T10:31:45Z",
        },
      },
      null,
      2
    ),
    responseBody: JSON.stringify({ received: true, processed: true }, null, 2),
  },
  {
    id: "dl_2",
    webhookId: "wh_3",
    webhookName: "Slack Notifications",
    event: "invoice.overdue",
    status: "failed",
    responseCode: 503,
    attempt: 3,
    timestamp: "2026-07-19T09:15:00Z",
    requestBody: JSON.stringify(
      {
        event: "invoice.overdue",
        data: {
          invoice_id: "inv_7h3j9k",
          amount: 149.50,
          due_date: "2026-07-15T00:00:00Z",
          days_overdue: 4,
        },
      },
      null,
      2
    ),
    responseBody: JSON.stringify({ error: "Service temporarily unavailable" }, null, 2),
  },
  {
    id: "dl_3",
    webhookId: "wh_2",
    webhookName: "User Analytics",
    event: "user.created",
    status: "success",
    responseCode: 200,
    attempt: 1,
    timestamp: "2026-07-19T10:28:00Z",
    requestBody: JSON.stringify(
      {
        event: "user.created",
        data: {
          user_id: "usr_4t6y8u",
          email: "newuser@example.com",
          plan: "pro",
          created_at: "2026-07-19T10:27:50Z",
        },
      },
      null,
      2
    ),
    responseBody: JSON.stringify({ received: true }, null, 2),
  },
  {
    id: "dl_4",
    webhookId: "wh_5",
    webhookName: "CRM Integration",
    event: "subscription.created",
    status: "success",
    responseCode: 201,
    attempt: 1,
    timestamp: "2026-07-19T10:05:00Z",
    requestBody: JSON.stringify(
      {
        event: "subscription.created",
        data: {
          subscription_id: "sub_m3n5o7",
          user_id: "usr_2q4w6e",
          plan: "enterprise",
          monthly_price: 499.0,
        },
      },
      null,
      2
    ),
    responseBody: JSON.stringify({ id: "crm_sub_8812", synced: true }, null, 2),
  },
  {
    id: "dl_5",
    webhookId: "wh_1",
    webhookName: "Payment Processor",
    event: "payment.failed",
    status: "success",
    responseCode: 200,
    attempt: 1,
    timestamp: "2026-07-19T08:44:00Z",
    requestBody: JSON.stringify(
      {
        event: "payment.failed",
        data: {
          payment_id: "pay_1a3s5d",
          amount: 79.0,
          reason: "insufficient_funds",
          card_last4: "4242",
        },
      },
      null,
      2
    ),
    responseBody: JSON.stringify({ received: true, alert_sent: true }, null, 2),
  },
  {
    id: "dl_6",
    webhookId: "wh_3",
    webhookName: "Slack Notifications",
    event: "order.shipped",
    status: "success",
    responseCode: 200,
    attempt: 2,
    timestamp: "2026-07-18T16:20:00Z",
    requestBody: JSON.stringify(
      {
        event: "order.shipped",
        data: {
          order_id: "ord_9c7v5b",
          tracking_number: "1Z999AA10123456784",
          carrier: "UPS",
        },
      },
      null,
      2
    ),
    responseBody: JSON.stringify({ ok: true }, null, 2),
  },
]

export default function WebhooksPage() {
  const [endpoints, setEndpoints] = useState<WebhookEndpoint[]>(initialEndpoints)
  const [logs, setLogs] = useState<DeliveryLog[]>(initialLogs)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingEndpoint, setEditingEndpoint] = useState<WebhookEndpoint | null>(null)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [deletingEndpoint, setDeletingEndpoint] = useState<WebhookEndpoint | null>(null)
  const [expandedLog, setExpandedLog] = useState<string | null>(null)
  const [testResult, setTestResult] = useState<{
    status: "success" | "failed" | null
    message: string
  }>({ status: null, message: "" })
  const [testing, setTesting] = useState(false)
  const [testTarget, setTestTarget] = useState<string>("")

  const [formName, setFormName] = useState("")
  const [formUrl, setFormUrl] = useState("")
  const [formSecret, setFormSecret] = useState("")
  const [formEvents, setFormEvents] = useState<string[]>([])
  const [formActive, setFormActive] = useState(true)

  const activeEndpoints = endpoints.filter((e) => e.active)
  const failedToday = endpoints.reduce((sum, e) => sum + e.failedDeliveries, 0)
  const totalDeliveries = endpoints.reduce((sum, e) => sum + e.totalDeliveries, 0)
  const totalSuccess = totalDeliveries - failedToday
  const successRate = totalDeliveries > 0 ? Math.round((totalSuccess / totalDeliveries) * 100) : 0

  function openAddDialog() {
    setEditingEndpoint(null)
    setFormName("")
    setFormUrl("")
    setFormSecret(generateSecret())
    setFormEvents([])
    setFormActive(true)
    setDialogOpen(true)
  }

  function openEditDialog(endpoint: WebhookEndpoint) {
    setEditingEndpoint(endpoint)
    setFormName(endpoint.name)
    setFormUrl(endpoint.url)
    setFormSecret(endpoint.secret)
    setFormEvents([...endpoint.events])
    setFormActive(endpoint.active)
    setDialogOpen(true)
  }

  function handleSave() {
    if (!formName.trim() || !formUrl.trim()) return

    if (editingEndpoint) {
      setEndpoints((prev) =>
        prev.map((ep) =>
          ep.id === editingEndpoint.id
            ? {
                ...ep,
                name: formName,
                url: formUrl,
                secret: formSecret,
                events: formEvents,
                active: formActive,
              }
            : ep
        )
      )
    } else {
      const newEndpoint: WebhookEndpoint = {
        id: `wh_${Date.now()}`,
        name: formName,
        url: formUrl,
        secret: formSecret,
        events: formEvents,
        active: formActive,
        lastDeliveryStatus: null,
        lastDeliveryAt: null,
        totalDeliveries: 0,
        failedDeliveries: 0,
      }
      setEndpoints((prev) => [...prev, newEndpoint])
    }
    setDialogOpen(false)
  }

  function confirmDelete(endpoint: WebhookEndpoint) {
    setDeletingEndpoint(endpoint)
    setDeleteDialogOpen(true)
  }

  function handleDelete() {
    if (deletingEndpoint) {
      setEndpoints((prev) => prev.filter((ep) => ep.id !== deletingEndpoint.id))
      setLogs((prev) => prev.filter((log) => log.webhookId !== deletingEndpoint.id))
    }
    setDeleteDialogOpen(false)
    setDeletingEndpoint(null)
  }

  function toggleEndpointActive(id: string) {
    setEndpoints((prev) =>
      prev.map((ep) => (ep.id === id ? { ...ep, active: !ep.active } : ep))
    )
  }

  function toggleFormEvent(eventId: string) {
    setFormEvents((prev) =>
      prev.includes(eventId) ? prev.filter((e) => e !== eventId) : [...prev, eventId]
    )
  }

  function copyToClipboard(text: string) {
    navigator.clipboard.writeText(text)
  }

  function handleTestWebhook() {
    if (!testTarget) {
      setTestResult({ status: null, message: "Please select a webhook to test." })
      return
    }

    setTesting(true)
    setTestResult({ status: null, message: "" })

    setTimeout(() => {
      const endpoint = endpoints.find((e) => e.id === testTarget)
      if (!endpoint) {
        setTesting(false)
        setTestResult({ status: "failed", message: "Webhook not found." })
        return
      }

      const success = Math.random() > 0.2
      const code = success ? 200 : 500

      const newLog: DeliveryLog = {
        id: `dl_${Date.now()}`,
        webhookId: endpoint.id,
        webhookName: endpoint.name,
        event: "webhook.test",
        status: success ? "success" : "failed",
        responseCode: code,
        attempt: 1,
        timestamp: new Date().toISOString(),
        requestBody: JSON.stringify({ event: "webhook.test", data: { ping: true } }, null, 2),
        responseBody: success
          ? JSON.stringify({ received: true, pong: true }, null, 2)
          : JSON.stringify({ error: "Internal server error" }, null, 2),
      }

      setLogs((prev) => [newLog, ...prev])
      setTestResult({
        status: success ? "success" : "failed",
        message: success
          ? `Test ping to "${endpoint.name}" succeeded (${code})`
          : `Test ping to "${endpoint.name}" failed (${code})`,
      })
      setTesting(false)
    }, 1500)
  }

  function formatTimestamp(ts: string): string {
    const d = new Date(ts)
    const now = new Date()
    const diffMs = now.getTime() - d.getTime()
    const diffMin = Math.floor(diffMs / 60000)
    if (diffMin < 1) return "Just now"
    if (diffMin < 60) return `${diffMin}m ago`
    const diffHr = Math.floor(diffMin / 60)
    if (diffHr < 24) return `${diffHr}h ago`
    const diffDay = Math.floor(diffHr / 24)
    return `${diffDay}d ago`
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Webhooks</h1>
          <p className="text-sm text-muted-foreground">
            Manage outgoing webhook endpoints
          </p>
        </div>
        <Button onClick={openAddDialog}>
          <Plus className="mr-2 h-4 w-4" />
          Add Webhook
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Endpoints
            </CardTitle>
            <Webhook className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{endpoints.length}</div>
            <p className="text-xs text-muted-foreground">
              {activeEndpoints.length} active
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Active
            </CardTitle>
            <Activity className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeEndpoints.length}</div>
            <p className="text-xs text-muted-foreground">
              of {endpoints.length} endpoints
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Failed Today
            </CardTitle>
            <AlertCircle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{failedToday}</div>
            <p className="text-xs text-muted-foreground">
              across all endpoints
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Success Rate
            </CardTitle>
            <Check className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{successRate}%</div>
            <p className="text-xs text-muted-foreground">
              {totalSuccess.toLocaleString()} / {totalDeliveries.toLocaleString()}
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {endpoints.map((endpoint) => (
          <Card key={endpoint.id} className="relative">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="space-y-1 min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-base">{endpoint.name}</CardTitle>
                    {endpoint.active ? (
                      <Badge variant="default" className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20">
                        Active
                      </Badge>
                    ) : (
                      <Badge variant="secondary" className="text-muted-foreground">
                        Inactive
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <code className="truncate max-w-[200px] bg-muted px-1.5 py-0.5 rounded text-[11px]">
                      {endpoint.url}
                    </code>
                    <button
                      onClick={() => copyToClipboard(endpoint.url)}
                      className="shrink-0 hover:text-foreground transition-colors"
                    >
                      <Copy className="h-3 w-3" />
                    </button>
                    <a
                      href={endpoint.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 hover:text-foreground transition-colors"
                    >
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
                <Switch
                  checked={endpoint.active}
                  onCheckedChange={() => toggleEndpointActive(endpoint.id)}
                />
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex flex-wrap gap-1.5">
                {endpoint.events.map((event) => (
                  <Badge
                    key={event}
                    variant="outline"
                    className="text-[10px] px-1.5 py-0"
                  >
                    {event}
                  </Badge>
                ))}
              </div>

              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5">
                  {endpoint.lastDeliveryStatus === "success" && (
                    <>
                      <Check className="h-3 w-3 text-emerald-500" />
                      <span className="text-emerald-600 dark:text-emerald-400">
                        Last delivery: Success
                      </span>
                    </>
                  )}
                  {endpoint.lastDeliveryStatus === "failed" && (
                    <>
                      <X className="h-3 w-3 text-red-500" />
                      <span className="text-red-600 dark:text-red-400">
                        Last delivery: Failed
                      </span>
                    </>
                  )}
                  {endpoint.lastDeliveryStatus === "pending" && (
                    <>
                      <Clock className="h-3 w-3 text-amber-500" />
                      <span className="text-amber-600 dark:text-amber-400">
                        Last delivery: Pending
                      </span>
                    </>
                  )}
                  {endpoint.lastDeliveryStatus === null && (
                    <span className="text-muted-foreground">
                      No deliveries yet
                    </span>
                  )}
                </div>
                {endpoint.lastDeliveryAt && (
                  <span className="text-muted-foreground">
                    {formatTimestamp(endpoint.lastDeliveryAt)}
                  </span>
                )}
              </div>

              <div className="flex items-center justify-between pt-1 border-t">
                <span className="text-[11px] text-muted-foreground">
                  {endpoint.totalDeliveries.toLocaleString()} deliveries &middot;{" "}
                  {endpoint.failedDeliveries} failed
                </span>
                <div className="flex gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7"
                    onClick={() => openEditDialog(endpoint)}
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7 text-red-500 hover:text-red-600 hover:bg-red-500/10"
                    onClick={() => confirmDelete(endpoint)}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5" />
                Delivery Logs
              </CardTitle>
              <p className="text-sm text-muted-foreground mt-1">
                Recent webhook delivery attempts
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Select value={testTarget} onValueChange={(v) => v && setTestTarget(v)}>
                <SelectTrigger className="w-[200px]">
                  <SelectValue placeholder="Select webhook" />
                </SelectTrigger>
                <SelectContent>
                  {endpoints
                    .filter((e) => e.active)
                    .map((ep) => (
                      <SelectItem key={ep.id} value={ep.id}>
                        {ep.name}
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>
              <Button
                variant="outline"
                onClick={handleTestWebhook}
                disabled={testing}
              >
                <RefreshCw
                  className={cn("mr-2 h-4 w-4", testing && "animate-spin")}
                />
                {testing ? "Sending..." : "Test Webhook"}
              </Button>
            </div>
          </div>
          {testResult.status && (
            <div
              className={cn(
                "flex items-center gap-2 rounded-md px-3 py-2 text-sm mt-2",
                testResult.status === "success"
                  ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                  : "bg-red-500/10 text-red-600 dark:text-red-400"
              )}
            >
              {testResult.status === "success" ? (
                <Check className="h-4 w-4 shrink-0" />
              ) : (
                <X className="h-4 w-4 shrink-0" />
              )}
              {testResult.message}
            </div>
          )}
          {testResult.status === null && testResult.message && (
            <div className="flex items-center gap-2 rounded-md bg-amber-500/10 px-3 py-2 text-sm text-amber-600 dark:text-amber-400 mt-2">
              <AlertCircle className="h-4 w-4 shrink-0" />
              {testResult.message}
            </div>
          )}
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Webhook</TableHead>
                  <TableHead>Event</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="hidden sm:table-cell">
                    Response
                  </TableHead>
                  <TableHead className="hidden sm:table-cell">
                    Attempt
                  </TableHead>
                  <TableHead>Time</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {logs.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="h-24 text-center text-muted-foreground">
                      No delivery logs yet.
                    </TableCell>
                  </TableRow>
                ) : (
                  logs.map((log) => (
                    <>
                      <TableRow
                        key={log.id}
                        className="cursor-pointer"
                        onClick={() =>
                          setExpandedLog(expandedLog === log.id ? null : log.id)
                        }
                      >
                        <TableCell className="font-medium">
                          {log.webhookName}
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className="text-[10px]">
                            {log.event}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {log.status === "success" ? (
                            <Badge className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20">
                              <Check className="mr-1 h-3 w-3" />
                              Success
                            </Badge>
                          ) : log.status === "failed" ? (
                            <Badge className="bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20">
                              <X className="mr-1 h-3 w-3" />
                              Failed
                            </Badge>
                          ) : (
                            <Badge className="bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20">
                              <Clock className="mr-1 h-3 w-3" />
                              Pending
                            </Badge>
                          )}
                        </TableCell>
                        <TableCell className="hidden sm:table-cell">
                          <code
                            className={cn(
                              "text-xs px-1.5 py-0.5 rounded",
                              log.responseCode && log.responseCode < 300
                                ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                                : "bg-red-500/10 text-red-600 dark:text-red-400"
                            )}
                          >
                            {log.responseCode ?? "—"}
                          </code>
                        </TableCell>
                        <TableCell className="hidden sm:table-cell">
                          <span className="text-muted-foreground">
                            #{log.attempt}
                          </span>
                        </TableCell>
                        <TableCell className="text-muted-foreground text-xs whitespace-nowrap">
                          {formatTimestamp(log.timestamp)}
                        </TableCell>
                      </TableRow>
                      {expandedLog === log.id && (
                        <TableRow key={`${log.id}-expanded`}>
                          <TableCell colSpan={6} className="p-0">
                            <div className="grid gap-4 p-4 sm:grid-cols-2 bg-muted/30">
                              <div>
                                <h4 className="text-xs font-semibold mb-2 text-muted-foreground uppercase tracking-wide">
                                  Request Payload
                                </h4>
                                <pre className="text-xs bg-background border rounded-md p-3 overflow-x-auto max-h-64 overflow-y-auto">
                                  {log.requestBody}
                                </pre>
                              </div>
                              <div>
                                <h4 className="text-xs font-semibold mb-2 text-muted-foreground uppercase tracking-wide">
                                  Response Payload
                                </h4>
                                <pre className="text-xs bg-background border rounded-md p-3 overflow-x-auto max-h-64 overflow-y-auto">
                                  {log.responseBody}
                                </pre>
                              </div>
                            </div>
                          </TableCell>
                        </TableRow>
                      )}
                    </>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>
              {editingEndpoint ? "Edit Webhook" : "Add Webhook"}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <label className="text-sm font-medium">Name</label>
              <Input
                placeholder="e.g. Payment Processor"
                value={formName}
                onChange={(e) => setFormName(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">URL</label>
              <Input
                placeholder="https://example.com/webhooks"
                value={formUrl}
                onChange={(e) => setFormUrl(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Secret Key</label>
              <div className="flex gap-2">
                <Input
                  value={formSecret}
                  readOnly
                  className="font-mono text-xs"
                />
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  className="shrink-0"
                  onClick={() => setFormSecret(generateSecret())}
                >
                  <RefreshCw className="h-4 w-4" />
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  className="shrink-0"
                  onClick={() => copyToClipboard(formSecret)}
                >
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
              <p className="text-[11px] text-muted-foreground">
                Use this secret to verify webhook signatures.
              </p>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Events</label>
              <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto border rounded-md p-3">
                {AVAILABLE_EVENTS.map((event) => (
                  <label
                    key={event.id}
                    className="flex items-center gap-2 text-sm cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={formEvents.includes(event.id)}
                      onChange={() => toggleFormEvent(event.id)}
                      className="rounded border-input"
                    />
                    <code className="text-xs">{event.label}</code>
                  </label>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium">Active</label>
              <Switch checked={formActive} onCheckedChange={setFormActive} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSave} disabled={!formName.trim() || !formUrl.trim()}>
              {editingEndpoint ? "Save Changes" : "Create Webhook"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Delete Webhook</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            Are you sure you want to delete{" "}
            <span className="font-semibold text-foreground">
              {deletingEndpoint?.name}
            </span>
            ? This action cannot be undone and all associated delivery logs will be
            removed.
          </p>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setDeleteDialogOpen(false)
                setDeletingEndpoint(null)
              }}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleDelete}
            >
              <Trash2 className="mr-2 h-4 w-4" />
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}