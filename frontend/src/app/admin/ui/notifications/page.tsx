"use client"

import { useState } from "react"
import { X, Check, AlertCircle, Info, AlertTriangle, Bell, ShoppingCart, User, MessageSquare, ThumbsUp, Star, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"

interface Toast { id: number; type: string; title: string; message: string }

export default function NotificationsPage() {
  const [toasts, setToasts] = useState<Toast[]>([])

  const addToast = (type: string, title: string, message: string) => {
    const id = Date.now()
    setToasts((prev) => [...prev, { id, type, title, message }])
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 5000)
  }

  const dismissToast = (id: number) => setToasts((prev) => prev.filter((t) => t.id !== id))

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Notifications</h1>
        <p className="text-sm text-muted-foreground mt-1">Toast notification system with multiple variants, activity feed, and preference controls.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Trigger Notifications</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-3">
            <Button onClick={() => addToast("success", "Operation Complete", "Your changes have been saved successfully.")} className="bg-green-600 hover:bg-green-700 dark:bg-green-500 dark:hover:bg-green-600 cursor-pointer">
              <Check className="mr-1.5 size-4" /> Success
            </Button>
            <Button variant="destructive" onClick={() => addToast("error", "Error Occurred", "Something went wrong. Please try again.")} className="cursor-pointer">
              <AlertCircle className="mr-1.5 size-4" /> Error
            </Button>
            <Button variant="outline" onClick={() => addToast("info", "Information", "Your session will expire in 5 minutes.")} className="cursor-pointer">
              <Info className="mr-1.5 size-4" /> Info
            </Button>
            <Button variant="secondary" onClick={() => addToast("warning", "Storage Warning", "You have exceeded 80% of your storage limit.")} className="cursor-pointer">
              <AlertTriangle className="mr-1.5 size-4" /> Warning
            </Button>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button variant="ghost" size="sm" onClick={() => addToast("success", "Payment Received", "$1,234.56 has been credited.")} className="cursor-pointer">
              <Star className="mr-1.5 size-3.5" /> Payment
            </Button>
            <Button variant="ghost" size="sm" onClick={() => addToast("info", "New Feature", "Dark mode is now available in settings.")} className="cursor-pointer">
              <Heart className="mr-1.5 size-3.5" /> Feature
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Recent Activity Feed</CardTitle>
        </CardHeader>
        <CardContent className="space-y-0 p-0">
          {[
            { icon: ShoppingCart, text: "New order placed (#1234)", time: "2 min ago", color: "bg-blue-500 dark:bg-blue-600", badge: "New" },
            { icon: User, text: "John Doe registered a new account", time: "15 min ago", color: "bg-green-500 dark:bg-green-600", badge: "New" },
            { icon: MessageSquare, text: "New support ticket opened — Priority: High", time: "1 hour ago", color: "bg-purple-500 dark:bg-purple-600", badge: "Urgent" },
            { icon: ThumbsUp, text: "Project milestone approved by stakeholders", time: "3 hours ago", color: "bg-orange-500 dark:bg-orange-600", badge: "Done" },
            { icon: AlertCircle, text: "Server CPU usage exceeded 85% threshold", time: "5 hours ago", color: "bg-red-500 dark:bg-red-600", badge: "Alert" },
          ].map((item, idx) => (
            <div key={idx} className={`flex items-start gap-3 p-4 ${idx < 4 ? "border-b" : ""} hover:bg-muted/20 transition-colors`}>
              <div className={`flex size-8 shrink-0 items-center justify-center rounded-full ${item.color}`}>
                <item.icon className="size-4 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm">{item.text}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{item.time}</p>
              </div>
              <Badge variant={item.badge === "Alert" ? "destructive" : item.badge === "Urgent" ? "default" : "secondary"} className="text-[10px]">{item.badge}</Badge>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Notification Preferences</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {[
            { label: "Email Notifications", desc: "Receive daily updates via email", enabled: true },
            { label: "Push Notifications", desc: "Receive real-time push notifications in browser", enabled: true },
            { label: "SMS Alerts", desc: "Get text messages for urgent system issues", enabled: false },
            { label: "Weekly Digest", desc: "Weekly summary of all account activities", enabled: false },
          ].map((pref) => (
            <div key={pref.label} className="flex items-center justify-between rounded-lg border p-3.5 transition-colors hover:bg-muted/20">
              <div className="flex items-start gap-3">
                <Bell className="mt-0.5 size-4 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">{pref.label}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{pref.desc}</p>
                </div>
              </div>
              <Switch defaultChecked={pref.enabled} />
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Toast container */}
      <div className="fixed bottom-4 right-4 z-50 space-y-2 max-w-sm">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`flex items-start gap-3 rounded-lg border p-4 shadow-lg backdrop-blur-sm animate-in slide-in-from-right ${
              t.type === "success" ? "border-green-200 bg-green-50 dark:border-green-900 dark:bg-green-950"
              : t.type === "error" ? "border-red-200 bg-red-50 dark:border-red-900 dark:bg-red-950"
              : t.type === "warning" ? "border-yellow-200 bg-yellow-50 dark:border-yellow-900 dark:bg-yellow-950"
              : "border-blue-200 bg-blue-50 dark:border-blue-900 dark:bg-blue-950"
            }`}
          >
            <div className="flex-1 min-w-0">
              <p className={`text-sm font-medium ${
                t.type === "success" ? "text-green-800 dark:text-green-200"
                : t.type === "error" ? "text-red-800 dark:text-red-200"
                : t.type === "warning" ? "text-yellow-800 dark:text-yellow-200"
                : "text-blue-800 dark:text-blue-200"
              }`}>{t.title}</p>
              <p className={`text-xs mt-0.5 ${
                t.type === "success" ? "text-green-600 dark:text-green-300"
                : t.type === "error" ? "text-red-600 dark:text-red-300"
                : t.type === "warning" ? "text-yellow-600 dark:text-yellow-300"
                : "text-blue-600 dark:text-blue-300"
              }`}>{t.message}</p>
            </div>
            <Button variant="ghost" size="icon-xs" onClick={() => dismissToast(t.id)} className="shrink-0 cursor-pointer">
              <X className="size-3.5" />
            </Button>
          </div>
        ))}
      </div>
    </div>
  )
}
