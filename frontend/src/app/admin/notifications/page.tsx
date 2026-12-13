"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Bell,
  Check,
  X,
  Settings,
  Clock,
  AlertCircle,
  Info,
  CheckCircle,
  AlertTriangle,
  Mail,
  MailOpen,
  Trash2,
  CheckCheck,
} from "lucide-react"

interface Notification {
  id: string
  type: "success" | "warning" | "error" | "info"
  title: string
  message: string
  timestamp: string
  read: boolean
}

interface NotificationSetting {
  id: string
  name: string
  enabled: boolean
  inApp: boolean
  email: boolean
}

const initialNotifications: Notification[] = [
  {
    id: "1",
    type: "success",
    title: "Payment Received",
    message: "Your payment of $249.99 has been processed successfully.",
    timestamp: "2 min ago",
    read: false,
  },
  {
    id: "2",
    type: "warning",
    title: "Security Alert",
    message: "New login detected from an unrecognized device in Berlin, Germany.",
    timestamp: "15 min ago",
    read: false,
  },
  {
    id: "3",
    type: "info",
    title: "New User Registration",
    message: "John Smith has registered a new account and is pending verification.",
    timestamp: "1 hour ago",
    read: false,
  },
  {
    id: "4",
    type: "error",
    title: "System Update Failed",
    message: "The scheduled system update could not be applied. Manual intervention required.",
    timestamp: "2 hours ago",
    read: true,
  },
  {
    id: "5",
    type: "success",
    title: "Report Ready",
    message: "Monthly analytics report for June 2026 is now available for download.",
    timestamp: "3 hours ago",
    read: true,
  },
  {
    id: "6",
    type: "info",
    title: "Task Assigned",
    message: "You have been assigned to the Q3 Marketing Campaign project.",
    timestamp: "5 hours ago",
    read: true,
  },
  {
    id: "7",
    type: "warning",
    title: "Storage Almost Full",
    message: "Your storage usage has reached 89%. Consider upgrading your plan.",
    timestamp: "1 day ago",
    read: true,
  },
  {
    id: "8",
    type: "success",
    title: "Backup Complete",
    message: "Weekly system backup completed successfully. All data is safe.",
    timestamp: "1 day ago",
    read: true,
  },
]

const initialSettings: NotificationSetting[] = [
  { id: "system", name: "System Updates", enabled: true, inApp: true, email: false },
  { id: "security", name: "Security Alerts", enabled: true, inApp: true, email: true },
  { id: "users", name: "New Users", enabled: true, inApp: true, email: false },
  { id: "reports", name: "Report Ready", enabled: true, inApp: true, email: true },
  { id: "payments", name: "Payment Received", enabled: true, inApp: true, email: true },
  { id: "tasks", name: "Task Assigned", enabled: false, inApp: true, email: false },
]

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications)
  const [settings, setSettings] = useState<NotificationSetting[]>(initialSettings)
  const [activeTab, setActiveTab] = useState("all")
  const [quietHoursEnabled, setQuietHoursEnabled] = useState(false)
  const [quietStart, setQuietStart] = useState("22:00")
  const [quietEnd, setQuietEnd] = useState("07:00")
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  const unreadCount = notifications.filter((n) => !n.read).length

  const filteredNotifications = notifications.filter((notification) => {
    if (activeTab === "all") return true
    if (activeTab === "unread") return !notification.read
    if (activeTab === "mentions") return notification.title.toLowerCase().includes("assigned") || notification.title.toLowerCase().includes("mention")
    return true
  })

  const markAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    )
  }

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
  }

  const dismissNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id))
  }

  const toggleSetting = (id: string) => {
    setSettings((prev) =>
      prev.map((s) => (s.id === id ? { ...s, enabled: !s.enabled } : s))
    )
  }

  const toggleSettingDelivery = (id: string, method: "inApp" | "email") => {
    setSettings((prev) =>
      prev.map((s) => (s.id === id ? { ...s, [method]: !s[method] } : s))
    )
  }

  const getTypeIcon = (type: Notification["type"]) => {
    switch (type) {
      case "success":
        return <CheckCircle className="h-5 w-5 text-green-500" />
      case "warning":
        return <AlertTriangle className="h-5 w-5 text-amber-500" />
      case "error":
        return <AlertCircle className="h-5 w-5 text-red-500" />
      case "info":
        return <Info className="h-5 w-5 text-blue-500" />
    }
  }

  const getTypeAvatarBg = (type: Notification["type"]) => {
    switch (type) {
      case "success":
        return "bg-green-100 dark:bg-green-900/30"
      case "warning":
        return "bg-amber-100 dark:bg-amber-900/30"
      case "error":
        return "bg-red-100 dark:bg-red-900/30"
      case "info":
        return "bg-blue-100 dark:bg-blue-900/30"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Notifications</h1>
          <p className="text-muted-foreground mt-1">
            Stay updated with system activities
          </p>
        </div>
        <Button onClick={markAllAsRead} variant="outline" size="sm">
          <CheckCheck className="mr-2 h-4 w-4" />
          Mark All Read
          {unreadCount > 0 && (
            <Badge variant="secondary" className="ml-2">
              {unreadCount}
            </Badge>
          )}
        </Button>
      </div>

      <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v)} className="w-full">
        <TabsList className="grid w-full grid-cols-3 max-w-[400px]">
          <TabsTrigger value="all" className="flex items-center gap-2">
            <Bell className="h-4 w-4" />
            All
          </TabsTrigger>
          <TabsTrigger value="unread" className="flex items-center gap-2">
            <Mail className="h-4 w-4" />
            Unread
            {unreadCount > 0 && (
              <Badge variant="secondary" className="ml-1 h-5 px-1.5 text-xs">
                {unreadCount}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="mentions" className="flex items-center gap-2">
            <MailOpen className="h-4 w-4" />
            Mentions
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-4">
          <NotificationsList
            notifications={filteredNotifications}
            hoveredId={hoveredId}
            setHoveredId={setHoveredId}
            markAsRead={markAsRead}
            dismissNotification={dismissNotification}
            getTypeIcon={getTypeIcon}
            getTypeAvatarBg={getTypeAvatarBg}
          />
        </TabsContent>

        <TabsContent value="unread" className="mt-4">
          <NotificationsList
            notifications={filteredNotifications}
            hoveredId={hoveredId}
            setHoveredId={setHoveredId}
            markAsRead={markAsRead}
            dismissNotification={dismissNotification}
            getTypeIcon={getTypeIcon}
            getTypeAvatarBg={getTypeAvatarBg}
          />
        </TabsContent>

        <TabsContent value="mentions" className="mt-4">
          <NotificationsList
            notifications={filteredNotifications}
            hoveredId={hoveredId}
            setHoveredId={setHoveredId}
            markAsRead={markAsRead}
            dismissNotification={dismissNotification}
            getTypeIcon={getTypeIcon}
            getTypeAvatarBg={getTypeAvatarBg}
          />
        </TabsContent>
      </Tabs>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5" />
            Notification Settings
          </CardTitle>
          <CardDescription>
            Configure how and when you receive notifications
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            {settings.map((setting) => (
              <div
                key={setting.id}
                className="flex items-center justify-between rounded-lg border p-4 transition-colors hover:bg-muted/50"
              >
                <div className="flex items-center gap-4">
                  <Switch
                    checked={setting.enabled}
                    onCheckedChange={() => toggleSetting(setting.id)}
                  />
                  <div>
                    <p className="font-medium">{setting.name}</p>
                    <p className="text-sm text-muted-foreground">
                      Receive notifications for {setting.name.toLowerCase()}
                    </p>
                  </div>
                </div>
                {setting.enabled && (
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        id={`${setting.id}-inapp`}
                        checked={setting.inApp}
                        onChange={() => toggleSettingDelivery(setting.id, "inApp")}
                        className="h-4 w-4 rounded border-gray-300"
                      />
                      <label
                        htmlFor={`${setting.id}-inapp`}
                        className="text-sm text-muted-foreground cursor-pointer"
                      >
                        In-app
                      </label>
                    </div>
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        id={`${setting.id}-email`}
                        checked={setting.email}
                        onChange={() => toggleSettingDelivery(setting.id, "email")}
                        className="h-4 w-4 rounded border-gray-300"
                      />
                      <label
                        htmlFor={`${setting.id}-email`}
                        className="text-sm text-muted-foreground cursor-pointer"
                      >
                        Email
                      </label>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="border-t pt-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="font-medium">Quiet Hours</p>
                  <p className="text-sm text-muted-foreground">
                    Pause notifications during specific hours
                  </p>
                </div>
              </div>
              <Switch
                checked={quietHoursEnabled}
                onCheckedChange={setQuietHoursEnabled}
              />
            </div>
            {quietHoursEnabled && (
              <div className="flex items-center gap-4 ml-8">
                <div className="flex items-center gap-2">
                  <label htmlFor="quiet-start" className="text-sm text-muted-foreground">
                    From
                  </label>
                  <input
                    type="time"
                    id="quiet-start"
                    value={quietStart}
                    onChange={(e) => setQuietStart(e.target.value)}
                    className="rounded-md border bg-background px-3 py-1.5 text-sm"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <label htmlFor="quiet-end" className="text-sm text-muted-foreground">
                    To
                  </label>
                  <input
                    type="time"
                    id="quiet-end"
                    value={quietEnd}
                    onChange={(e) => setQuietEnd(e.target.value)}
                    className="rounded-md border bg-background px-3 py-1.5 text-sm"
                  />
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

interface NotificationsListProps {
  notifications: Notification[]
  hoveredId: string | null
  setHoveredId: (id: string | null) => void
  markAsRead: (id: string) => void
  dismissNotification: (id: string) => void
  getTypeIcon: (type: Notification["type"]) => React.ReactNode
  getTypeAvatarBg: (type: Notification["type"]) => string
}

function NotificationsList({
  notifications,
  hoveredId,
  setHoveredId,
  markAsRead,
  dismissNotification,
  getTypeIcon,
  getTypeAvatarBg,
}: NotificationsListProps) {
  if (notifications.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-12">
          <Bell className="h-12 w-12 text-muted-foreground mb-4" />
          <p className="text-lg font-medium">No notifications</p>
          <p className="text-sm text-muted-foreground">
            You&apos;re all caught up! Check back later.
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-2">
      {notifications.map((notification) => (
        <Card
          key={notification.id}
          className={cn(
            "transition-all duration-200 cursor-pointer",
            !notification.read && "border-l-4 border-l-blue-500",
            hoveredId === notification.id && "shadow-md"
          )}
          onMouseEnter={() => setHoveredId(notification.id)}
          onMouseLeave={() => setHoveredId(null)}
          onClick={() => markAsRead(notification.id)}
        >
          <CardContent className="p-4">
            <div className="flex items-start gap-4">
              <Avatar className={cn("h-10 w-10", getTypeAvatarBg(notification.type))}>
                <AvatarFallback className="bg-transparent">
                  {getTypeIcon(notification.type)}
                </AvatarFallback>
              </Avatar>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p
                    className={cn(
                      "font-medium truncate",
                      !notification.read && "font-semibold"
                    )}
                  >
                    {notification.title}
                  </p>
                  {!notification.read && (
                    <span className="h-2 w-2 rounded-full bg-blue-500 flex-shrink-0" />
                  )}
                </div>
                <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
                  {notification.message}
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <Clock className="h-3 w-3 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">
                    {notification.timestamp}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1 flex-shrink-0">
                {hoveredId === notification.id && !notification.read && (
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={(e) => {
                      e.stopPropagation()
                      markAsRead(notification.id)
                    }}
                  >
                    <Check className="h-4 w-4" />
                  </Button>
                )}
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  onClick={(e) => {
                    e.stopPropagation()
                    dismissNotification(notification.id)
                  }}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}

      <div className="flex justify-center pt-4">
        <Button variant="outline" className="w-full max-w-sm">
          Load more
        </Button>
      </div>
    </div>
  )
}
