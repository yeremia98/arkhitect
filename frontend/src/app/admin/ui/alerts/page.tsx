"use client"

import { useState } from "react"
import {
  Info,
  CheckCircle,
  AlertTriangle,
  XCircle,
  X,
  Bell,
  ArrowUpRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const alerts = [
  {
    id: "info",
    title: "Information",
    description: "This is an informational alert to notify you about something.",
    icon: Info,
    bg: "bg-blue-50 dark:bg-blue-950/30",
    border: "border-blue-200 dark:border-blue-800",
    iconColor: "text-blue-600 dark:text-blue-400",
    titleColor: "text-blue-800 dark:text-blue-300",
    descColor: "text-blue-700 dark:text-blue-400",
  },
  {
    id: "success",
    title: "Success",
    description: "Your changes have been saved successfully.",
    icon: CheckCircle,
    bg: "bg-green-50 dark:bg-green-950/30",
    border: "border-green-200 dark:border-green-800",
    iconColor: "text-green-600 dark:text-green-400",
    titleColor: "text-green-800 dark:text-green-300",
    descColor: "text-green-700 dark:text-green-400",
  },
  {
    id: "warning",
    title: "Warning",
    description: "Your session will expire in 5 minutes. Please save your work.",
    icon: AlertTriangle,
    bg: "bg-yellow-50 dark:bg-yellow-950/30",
    border: "border-yellow-200 dark:border-yellow-800",
    iconColor: "text-yellow-600 dark:text-yellow-400",
    titleColor: "text-yellow-800 dark:text-yellow-300",
    descColor: "text-yellow-700 dark:text-yellow-400",
  },
  {
    id: "destructive",
    title: "Error",
    description: "There was a problem processing your request. Please try again.",
    icon: XCircle,
    bg: "bg-red-50 dark:bg-red-950/30",
    border: "border-red-200 dark:border-red-800",
    iconColor: "text-red-600 dark:text-red-400",
    titleColor: "text-red-800 dark:text-red-300",
    descColor: "text-red-700 dark:text-red-400",
  },
]

const toastTypes = [
  {
    id: "top-right",
    label: "Top Right",
    position: "top-4 right-4",
  },
  {
    id: "bottom-right",
    label: "Bottom Right",
    position: "bottom-4 right-4",
  },
  {
    id: "top-center",
    label: "Top Center",
    position: "top-4 left-1/2 -translate-x-1/2",
  },
]

export default function AlertsPage() {
  const [visibleAlerts, setVisibleAlerts] = useState<Record<string, boolean>>(
    Object.fromEntries(alerts.map((a) => [a.id, true]))
  )
  const [toasts, setToasts] = useState<Record<string, boolean>>({})

  const dismissAlert = (id: string) => {
    setVisibleAlerts((prev) => ({ ...prev, [id]: false }))
  }

  const showToast = (id: string) => {
    setToasts((prev) => ({ ...prev, [id]: true }))
    setTimeout(() => {
      setToasts((prev) => ({ ...prev, [id]: false }))
    }, 3000)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Alerts & Toasts</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Alert banners and toast notifications for user feedback.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Alert Banners</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {alerts.map((alert) => {
            const Icon = alert.icon
            if (!visibleAlerts[alert.id]) return null
            return (
              <div
                key={alert.id}
                className={`flex items-start gap-3 rounded-lg border p-4 ${alert.bg} ${alert.border}`}
              >
                <Icon className={`mt-0.5 size-5 shrink-0 ${alert.iconColor}`} />
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-medium ${alert.titleColor}`}>
                    {alert.title}
                  </p>
                  <p className={`text-sm mt-0.5 ${alert.descColor}`}>
                    {alert.description}
                  </p>
                </div>
                <button
                  onClick={() => dismissAlert(alert.id)}
                  className={`shrink-0 rounded p-0.5 transition-colors hover:bg-black/5 dark:hover:bg-white/10 ${alert.iconColor}`}
                >
                  <X className="size-4" />
                </button>
              </div>
            )
          })}
          {Object.values(visibleAlerts).every((v) => !v) && (
            <div className="flex flex-col items-center gap-2 py-6 text-sm text-muted-foreground">
              <Bell className="size-8" />
              <p>All alerts dismissed</p>
              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  setVisibleAlerts(Object.fromEntries(alerts.map((a) => [a.id, true])))
                }
              >
                Reset Alerts
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Toast Notifications</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3">
            {toastTypes.map((tt) => (
              <Button key={tt.id} variant="outline" onClick={() => showToast(tt.id)}>
                <ArrowUpRight className="mr-1.5 size-4" />
                Show {tt.label}
              </Button>
            ))}
          </div>

          {toastTypes.map((tt) => {
            if (!toasts[tt.id]) return null
            return (
              <div
                key={tt.id}
                className={`fixed z-50 flex items-center gap-3 rounded-lg border bg-popover p-4 shadow-lg ${tt.position}`}
              >
                <CheckCircle className="size-5 text-green-500" />
                <div>
                  <p className="text-sm font-medium">Success</p>
                  <p className="text-xs text-muted-foreground">
                    {tt.label} toast notification
                  </p>
                </div>
                <button
                  onClick={() => setToasts((prev) => ({ ...prev, [tt.id]: false }))}
                  className="shrink-0 rounded p-0.5 text-muted-foreground hover:text-foreground"
                >
                  <X className="size-4" />
                </button>
              </div>
            )
          })}
        </CardContent>
      </Card>
    </div>
  )
}
