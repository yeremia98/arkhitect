"use client";

import { useState } from "react";
import {
  Activity,
  User,
  FileText,
  ShoppingCart,
  DollarSign,
  Settings,
  Shield,
  MessageCircle,
  Upload,
  Download,
  Bell,
  Calendar,
  Clock,
  Filter,
  MoreHorizontal,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type ActivityType = "user" | "finance" | "order" | "settings" | "security" | "system";

interface ActivityItem {
  id: string;
  user: string;
  userInitials: string;
  action: string;
  target: string;
  targetType: string;
  type: ActivityType;
  timestamp: Date;
  details?: string;
  hasDetails: boolean;
}

const typeConfig: Record<ActivityType, { color: string; bg: string; icon: typeof Activity }> = {
  user: { color: "text-blue-500", bg: "bg-blue-500/10", icon: User },
  finance: { color: "text-green-500", bg: "bg-green-500/10", icon: DollarSign },
  order: { color: "text-orange-500", bg: "bg-orange-500/10", icon: ShoppingCart },
  settings: { color: "text-purple-500", bg: "bg-purple-500/10", icon: Settings },
  security: { color: "text-red-500", bg: "bg-red-500/10", icon: Shield },
  system: { color: "text-slate-500", bg: "bg-slate-500/10", icon: Activity },
};

const now = new Date("2026-07-19T12:00:00");

const allActivities: ActivityItem[] = [
  {
    id: "1",
    user: "Budi Santoso",
    userInitials: "BS",
    action: "added a new invoice",
    target: "INV-2026-0042",
    targetType: "Finance",
    type: "finance",
    timestamp: new Date(now.getTime() - 2 * 60 * 1000),
    hasDetails: true,
    details: "Invoice created for client PT Maju Jaya. Total amount: Rp 15,000,000. Due date: August 19, 2026.",
  },
  {
    id: "2",
    user: "Siti Rahayu",
    userInitials: "SR",
    action: "updated user role for",
    target: "Ahmad Fauzi",
    targetType: "User",
    type: "user",
    timestamp: new Date(now.getTime() - 8 * 60 * 1000),
    hasDetails: false,
  },
  {
    id: "3",
    user: "System",
    userInitials: "SY",
    action: "automated backup completed —",
    target: "2.4 GB archived",
    targetType: "System",
    type: "system",
    timestamp: new Date(now.getTime() - 23 * 60 * 1000),
    hasDetails: true,
    details: "Database backup completed successfully. Stored at /backups/2026-07-19/db_full.tar.gz. Next backup scheduled in 24 hours.",
  },
  {
    id: "4",
    user: "Dewi Lestari",
    userInitials: "DL",
    action: "placed a new order",
    target: "ORD-1089",
    targetType: "Order",
    type: "order",
    timestamp: new Date(now.getTime() - 1.5 * 60 * 60 * 1000),
    hasDetails: true,
    details: "Order contains 3 items: Widget Pro x10, Gadget Plus x5, Service Package Basic x1. Total: Rp 8,750,000.",
  },
  {
    id: "5",
    user: "Rizky Pratama",
    userInitials: "RP",
    action: "changed security policy",
    target: "Password Requirements",
    targetType: "Security",
    type: "security",
    timestamp: new Date(now.getTime() - 2 * 60 * 60 * 1000),
    hasDetails: false,
  },
  {
    id: "6",
    user: "Admin",
    userInitials: "AD",
    action: "modified system settings",
    target: "Email Notifications",
    targetType: "Settings",
    type: "settings",
    timestamp: new Date(now.getTime() - 3 * 60 * 60 * 1000),
    hasDetails: true,
    details: "Enabled weekly digest emails. Disabled transactional email notifications for test users. SMTP rate limit increased to 500/min.",
  },
  {
    id: "7",
    user: "Andi Wijaya",
    userInitials: "AW",
    action: "uploaded a document",
    target: "Q3 Financial Report.pdf",
    targetType: "File",
    type: "finance",
    timestamp: new Date(now.getTime() - 4.5 * 60 * 60 * 1000),
    hasDetails: false,
  },
  {
    id: "8",
    user: "Lina Mariana",
    userInitials: "LM",
    action: "commented on",
    target: "Project Alpha Brief",
    targetType: "Message",
    type: "system",
    timestamp: new Date(now.getTime() - 6 * 60 * 60 * 1000),
    hasDetails: false,
  },
  {
    id: "9",
    user: "Budi Santoso",
    userInitials: "BS",
    action: "exported report",
    target: "Sales Analytics — June 2026",
    targetType: "Report",
    type: "finance",
    timestamp: new Date(now.getTime() - 8 * 60 * 60 * 1000),
    hasDetails: false,
  },
  {
    id: "10",
    user: "Hendra Kusuma",
    userInitials: "HK",
    action: "created a new user account",
    target: "Putri Anggraini",
    targetType: "User",
    type: "user",
    timestamp: new Date(now.getTime() - 12 * 60 * 60 * 1000),
    hasDetails: true,
    details: "Account created with role: Editor. Department: Marketing. Initial password sent via email.",
  },
  {
    id: "11",
    user: "System",
    userInitials: "SY",
    action: "detected suspicious login attempt from",
    target: "103.45.67.89",
    targetType: "Security",
    type: "security",
    timestamp: new Date(now.getTime() - 18 * 60 * 60 * 1000),
    hasDetails: true,
    details: "Failed login attempt for user admin@company.com. IP address flagged. Attempt blocked after 3 failed tries. MFA required.",
  },
  {
    id: "12",
    user: "Rina Amelia",
    userInitials: "RA",
    action: "fulfilled order",
    target: "ORD-1082",
    targetType: "Order",
    type: "order",
    timestamp: new Date(now.getTime() - 24 * 60 * 60 * 1000),
    hasDetails: false,
  },
];

function formatRelativeTime(date: Date): string {
  const diff = now.getTime() - date.getTime();
  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes} min ago`;
  if (hours < 24) return `${hours}h ago`;
  return `${days}d ago`;
}

export default function ActivityFeedPage() {
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [dateRange, setDateRange] = useState<string>("today");
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());
  const [visibleCount, setVisibleCount] = useState(8);

  const toggleExpand = (id: string) => {
    setExpandedItems((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const filteredActivities = allActivities
    .filter((item) => {
      if (typeFilter !== "all" && item.type !== typeFilter) return false;
      const diff = now.getTime() - item.timestamp.getTime();
      const hoursDiff = diff / (1000 * 60 * 60);
      if (dateRange === "today" && hoursDiff > 24) return false;
      if (dateRange === "7days" && hoursDiff > 168) return false;
      return true;
    })
    .sort((a, b) =>
      sortOrder === "newest"
        ? b.timestamp.getTime() - a.timestamp.getTime()
        : a.timestamp.getTime() - b.timestamp.getTime()
    );

  const visibleActivities = filteredActivities.slice(0, visibleCount);
  const hasMore = visibleCount < filteredActivities.length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Activity Feed</h1>
          <p className="text-sm text-muted-foreground">
            Real-time activity stream across the system
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge
            variant="outline"
            className="border-green-500/30 bg-green-500/10 text-green-600 dark:text-green-400 gap-1.5 pr-3"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
            </span>
            Live — updates every 30s
          </Badge>
        </div>
      </div>

      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium">Filters</span>
            </div>

            <div className="flex flex-1 flex-wrap items-center gap-3">
              <Select value={typeFilter} onValueChange={(v) => v && setTypeFilter(v)}>
                <SelectTrigger className="w-[150px]">
                  <SelectValue placeholder="Activity type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Activities</SelectItem>
                  <SelectItem value="user">Users</SelectItem>
                  <SelectItem value="finance">Finance</SelectItem>
                  <SelectItem value="order">Orders</SelectItem>
                  <SelectItem value="settings">Settings</SelectItem>
                  <SelectItem value="security">Security</SelectItem>
                </SelectContent>
              </Select>

              <div className="flex items-center gap-1 rounded-lg border bg-muted/50 p-0.5">
                {(["today", "7days", "30days"] as const).map((range) => (
                  <button
                    key={range}
                    onClick={() => setDateRange(range)}
                    className={cn(
                      "rounded-md px-3 py-1.5 text-xs font-medium transition-all",
                      dateRange === range
                        ? "bg-background text-foreground shadow-sm"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {range === "today" ? "Today" : range === "7days" ? "7 Days" : "30 Days"}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-1 rounded-lg border bg-muted/50 p-0.5">
                {(["newest", "oldest"] as const).map((order) => (
                  <button
                    key={order}
                    onClick={() => setSortOrder(order)}
                    className={cn(
                      "rounded-md px-3 py-1.5 text-xs font-medium transition-all",
                      sortOrder === order
                        ? "bg-background text-foreground shadow-sm"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {order === "newest" ? "Newest" : "Oldest"}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {visibleActivities.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16 text-center">
            <div className="rounded-full bg-muted p-4 mb-4">
              <Activity className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold">No activities found</h3>
            <p className="mt-1 max-w-sm text-sm text-muted-foreground">
              There are no activities matching your current filters. Try adjusting
              the filters or check back later.
            </p>
            <Button
              variant="outline"
              className="mt-4"
              onClick={() => {
                setTypeFilter("all");
                setDateRange("today");
              }}
            >
              Reset Filters
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="relative">
          <div className="absolute left-[27px] top-0 bottom-0 w-px bg-border sm:left-[31px]" />

          <div className="space-y-1">
            {visibleActivities.map((item, index) => {
              const config = typeConfig[item.type];
              const Icon = config.icon;
              const isExpanded = expandedItems.has(item.id);

              return (
                <div
                  key={item.id}
                  className={cn(
                    "relative flex gap-3 pl-1 sm:pl-2",
                    "animate-in fade-in slide-in-from-left-4 duration-300",
                    index < visibleActivities.length - 1 && "pb-1"
                  )}
                  style={{ animationDelay: `${index * 40}ms` }}
                >
                  <div className="relative z-10 flex-shrink-0 pt-4">
                    <div
                      className={cn(
                        "flex h-[22px] w-[22px] items-center justify-center rounded-full border-[2.5px] border-background ring-2 ring-background sm:h-[26px] sm:w-[26px]",
                        config.bg
                      )}
                    >
                      <Icon className={cn("h-3 w-3 sm:h-3.5 sm:w-3.5", config.color)} />
                    </div>
                  </div>

                  <Card className="flex-1 transition-shadow hover:shadow-md">
                    <CardContent className="p-3 sm:p-4">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-start gap-3">
                          <Avatar className="h-8 w-8 border sm:h-9 sm:w-9">
                            <AvatarFallback
                              className={cn(
                                "text-xs font-semibold",
                                item.type === "user" && "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
                                item.type === "finance" && "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
                                item.type === "order" && "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400",
                                item.type === "settings" && "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
                                item.type === "security" && "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
                                item.type === "system" && "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400"
                              )}
                            >
                              {item.userInitials}
                            </AvatarFallback>
                          </Avatar>

                          <div className="min-w-0">
                            <p className="text-sm leading-snug">
                              <span className="font-semibold">{item.user}</span>{" "}
                              <span className="text-muted-foreground">{item.action}</span>{" "}
                              <button
                                onClick={() => toggleExpand(item.id)}
                                className="inline-flex items-center gap-1 font-semibold text-foreground underline-offset-2 hover:underline"
                              >
                                {item.target}
                              </button>
                            </p>
                            <div className="mt-1 flex items-center gap-2">
                              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                                <Clock className="h-3 w-3" />
                                {formatRelativeTime(item.timestamp)}
                              </span>
                              <Badge
                                variant="secondary"
                                className={cn(
                                  "px-1.5 py-0 text-[10px] font-medium",
                                  config.bg,
                                  config.color
                                )}
                              >
                                {item.targetType}
                              </Badge>
                            </div>
                          </div>
                        </div>

                        <div className="flex-shrink-0">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7"
                            onClick={() => toggleExpand(item.id)}
                          >
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>

                      {item.hasDetails && isExpanded && item.details && (
                        <div className="mt-3 ml-11 rounded-md border bg-muted/30 p-3 text-sm text-muted-foreground animate-in fade-in slide-in-from-top-1 duration-200">
                          <div className="flex items-center gap-1.5 mb-1.5">
                            <FileText className="h-3.5 w-3.5" />
                            <span className="text-xs font-medium text-foreground">Details</span>
                          </div>
                          {item.details}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {hasMore && (
        <div className="flex justify-center">
          <Button
            variant="outline"
            onClick={() => setVisibleCount((c) => c + 5)}
            className="gap-2"
          >
            <Download className="h-4 w-4" />
            Load More
            <span className="rounded-full bg-muted px-2 py-0.5 text-xs">
              {filteredActivities.length - visibleCount} remaining
            </span>
          </Button>
        </div>
      )}
    </div>
  );
}
