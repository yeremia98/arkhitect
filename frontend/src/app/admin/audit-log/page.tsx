"use client";

import { useState } from "react";
import {
  Shield,
  Search,
  Filter,
  Download,
  User,
  Clock,
  Activity,
  AlertTriangle,
  Plus,
  Edit3,
  Trash2,
  LogIn,
  FileOutput,
  ChevronLeft,
  ChevronRight,
  Eye,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

const ACTION_CONFIG: Record<string, { color: string; icon: React.ReactNode }> = {
  Create: {
    color: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400",
    icon: <Plus className="h-3 w-3" />,
  },
  Update: {
    color: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
    icon: <Edit3 className="h-3 w-3" />,
  },
  Delete: {
    color: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
    icon: <Trash2 className="h-3 w-3" />,
  },
  Login: {
    color: "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400",
    icon: <LogIn className="h-3 w-3" />,
  },
  Export: {
    color: "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400",
    icon: <FileOutput className="h-3 w-3" />,
  },
};

const STATUS_CONFIG: Record<string, string> = {
  Success: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400",
  Failed: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
  Warning: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",
};

const USERS = ["Sarah Chen", "Mike Johnson", "Emily Davis", "Alex Kim", "Jordan Lee", "System"];

const AUDIT_DATA = [
  {
    id: 1,
    timestamp: "2026-07-19 14:32:18",
    user: "Sarah Chen",
    initials: "SC",
    action: "Create",
    module: "Users",
    target: "User #1042 — Jordan Lee",
    ip: "192.168.1.45",
    status: "Success",
  },
  {
    id: 2,
    timestamp: "2026-07-19 14:28:05",
    user: "Mike Johnson",
    initials: "MJ",
    action: "Update",
    module: "Products",
    target: "SKU #8832 — Wireless Headphones",
    ip: "10.0.0.112",
    status: "Success",
  },
  {
    id: 3,
    timestamp: "2026-07-19 14:15:44",
    user: "System",
    initials: "SY",
    action: "Login",
    module: "Auth",
    target: "Automated backup login",
    ip: "127.0.0.1",
    status: "Success",
  },
  {
    id: 4,
    timestamp: "2026-07-19 13:58:22",
    user: "Emily Davis",
    initials: "ED",
    action: "Delete",
    module: "Orders",
    target: "Order #ORD-9917 — Cancelled",
    ip: "192.168.1.78",
    status: "Warning",
  },
  {
    id: 5,
    timestamp: "2026-07-19 13:41:10",
    user: "Alex Kim",
    initials: "AK",
    action: "Export",
    module: "Reports",
    target: "Q2 Revenue Report (CSV)",
    ip: "10.0.0.88",
    status: "Success",
  },
  {
    id: 6,
    timestamp: "2026-07-19 13:22:05",
    user: "Jordan Lee",
    initials: "JL",
    action: "Login",
    module: "Auth",
    target: "Login attempt — MFA verified",
    ip: "172.16.0.55",
    status: "Success",
  },
  {
    id: 7,
    timestamp: "2026-07-19 12:59:38",
    user: "Sarah Chen",
    initials: "SC",
    action: "Update",
    module: "Settings",
    target: "Tax rate changed 8% → 8.5%",
    ip: "192.168.1.45",
    status: "Success",
  },
  {
    id: 8,
    timestamp: "2026-07-19 12:44:12",
    user: "Mike Johnson",
    initials: "MJ",
    action: "Create",
    module: "Products",
    target: "Product #2201 — Ergonomic Chair",
    ip: "10.0.0.112",
    status: "Success",
  },
  {
    id: 9,
    timestamp: "2026-07-19 12:30:00",
    user: "Unknown",
    initials: "??",
    action: "Login",
    module: "Auth",
    target: "Failed login — invalid password",
    ip: "203.0.113.42",
    status: "Failed",
  },
  {
    id: 10,
    timestamp: "2026-07-19 11:55:47",
    user: "Emily Davis",
    initials: "ED",
    action: "Export",
    module: "Customers",
    target: "Customer list (PDF)",
    ip: "192.168.1.78",
    status: "Success",
  },
  {
    id: 11,
    timestamp: "2026-07-19 11:22:33",
    user: "Alex Kim",
    initials: "AK",
    action: "Update",
    module: "Inventory",
    target: "Bulk stock adjustment +50 units",
    ip: "10.0.0.88",
    status: "Success",
  },
  {
    id: 12,
    timestamp: "2026-07-19 10:45:18",
    user: "System",
    initials: "SY",
    action: "Create",
    module: "Reports",
    target: "Auto-generated daily summary",
    ip: "127.0.0.1",
    status: "Success",
  },
];

const DATE_RANGES = ["Today", "7 Days", "30 Days", "All"];
const ACTION_TYPES = ["All", "Create", "Update", "Delete", "Login", "Export"];
const MODULES = ["All", "Users", "Products", "Orders", "Auth", "Reports", "Settings", "Inventory", "Customers"];

export default function AuditLogPage() {
  const [selectedDate, setSelectedDate] = useState("Today");
  const [selectedAction, setSelectedAction] = useState("All");
  const [selectedUser, setSelectedUser] = useState("All");
  const [selectedModule, setSelectedModule] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const filteredData = AUDIT_DATA.filter((item) => {
    const matchesAction = selectedAction === "All" || item.action === selectedAction;
    const matchesUser = selectedUser === "All" || item.user === selectedUser;
    const matchesModule = selectedModule === "All" || item.module === selectedModule;
    const matchesSearch =
      searchQuery === "" ||
      item.target.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.user.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.ip.includes(searchQuery);
    return matchesAction && matchesUser && matchesModule && matchesSearch;
  });

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const totalEvents = AUDIT_DATA.length;
  const todayEvents = AUDIT_DATA.filter((e) => e.timestamp.startsWith("2026-07-19")).length;
  const uniqueUsers = new Set(AUDIT_DATA.map((e) => e.user)).size;
  const criticalEvents = AUDIT_DATA.filter((e) => e.status === "Failed" || e.status === "Warning").length;

  const stats = [
    {
      title: "Total Events",
      value: totalEvents,
      icon: <Activity className="h-5 w-5 text-blue-600 dark:text-blue-400" />,
      change: "+12%",
      changeColor: "text-emerald-600 dark:text-emerald-400",
      iconBg: "bg-blue-100 dark:bg-blue-900/30",
    },
    {
      title: "Today",
      value: todayEvents,
      icon: <Clock className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />,
      change: "+5%",
      changeColor: "text-emerald-600 dark:text-emerald-400",
      iconBg: "bg-emerald-100 dark:bg-emerald-900/30",
    },
    {
      title: "Unique Users",
      value: uniqueUsers,
      icon: <User className="h-5 w-5 text-purple-600 dark:text-purple-400" />,
      change: "+2",
      changeColor: "text-emerald-600 dark:text-emerald-400",
      iconBg: "bg-purple-100 dark:bg-purple-900/30",
    },
    {
      title: "Critical Events",
      value: criticalEvents,
      icon: <AlertTriangle className="h-5 w-5 text-red-600 dark:text-red-400" />,
      change: "-1",
      changeColor: "text-red-600 dark:text-red-400",
      iconBg: "bg-red-100 dark:bg-red-900/30",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-gray-50">
            Audit Log
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Track all system activities and changes
          </p>
        </div>
        <Button className="w-full sm:w-auto">
          <Download className="mr-2 h-4 w-4" />
          Export Log
        </Button>
      </div>

      {/* Filter Bar */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col gap-4">
            {/* Date range pills */}
            <div className="flex flex-wrap items-center gap-2">
              <Filter className="h-4 w-4 text-gray-500 dark:text-gray-400" />
              {DATE_RANGES.map((range) => (
                <button
                  key={range}
                  onClick={() => setSelectedDate(range)}
                  className={cn(
                    "rounded-full px-3 py-1 text-xs font-medium transition-colors",
                    selectedDate === range
                      ? "bg-gray-900 text-white dark:bg-gray-50 dark:text-gray-900"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700"
                  )}
                >
                  {range}
                </button>
              ))}
            </div>

            {/* Dropdowns & Search */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <Select value={selectedAction} onValueChange={(v) => v && setSelectedAction(v)}>
                <SelectTrigger>
                  <SelectValue placeholder="Action Type" />
                </SelectTrigger>
                <SelectContent>
                  {ACTION_TYPES.map((action) => (
                    <SelectItem key={action} value={action}>
                      {action}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedUser} onValueChange={(v) => v && setSelectedUser(v)}>
                <SelectTrigger>
                  <SelectValue placeholder="User" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All">All Users</SelectItem>
                  {USERS.map((user) => (
                    <SelectItem key={user} value={user}>
                      {user}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedModule} onValueChange={(v) => v && setSelectedModule(v)}>
                <SelectTrigger>
                  <SelectValue placeholder="Module" />
                </SelectTrigger>
                <SelectContent>
                  {MODULES.map((mod) => (
                    <SelectItem key={mod} value={mod}>
                      {mod}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <Input
                  placeholder="Search events..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                    {stat.title}
                  </p>
                  <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-gray-50">
                    {stat.value}
                  </p>
                </div>
                <div className={cn("rounded-xl p-3", stat.iconBg)}>
                  {stat.icon}
                </div>
              </div>
              <p className={cn("mt-2 text-xs font-medium", stat.changeColor)}>
                {stat.change} from yesterday
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Audit Table */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2 text-base">
              <Shield className="h-5 w-5 text-gray-500 dark:text-gray-400" />
              Activity Log
            </CardTitle>
            <span className="text-xs text-gray-500 dark:text-gray-400">
              Showing {paginatedData.length} of {filteredData.length} events
            </span>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead>Timestamp</TableHead>
                  <TableHead>User</TableHead>
                  <TableHead>Action</TableHead>
                  <TableHead className="hidden md:table-cell">Module</TableHead>
                  <TableHead>Target</TableHead>
                  <TableHead className="hidden lg:table-cell">IP Address</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedData.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="h-32 text-center">
                      <div className="flex flex-col items-center gap-2 text-gray-400">
                        <Eye className="h-8 w-8" />
                        <p className="text-sm">No events match the current filters.</p>
                      </div>
                    </TableCell>
                  </TableRow>
                ) : (
                  paginatedData.map((event) => {
                    const actionConfig = ACTION_CONFIG[event.action];
                    return (
                      <TableRow key={event.id}>
                        <TableCell>
                          <span className="whitespace-nowrap text-sm text-gray-600 dark:text-gray-400">
                            {event.timestamp}
                          </span>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div
                              className={cn(
                                "flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-white",
                                event.user === "System"
                                  ? "bg-gray-600 dark:bg-gray-500"
                                  : event.user === "Unknown"
                                    ? "bg-red-500"
                                    : "bg-gray-900 dark:bg-gray-50 dark:text-gray-900"
                              )}
                            >
                              {event.initials}
                            </div>
                            <span className="whitespace-nowrap text-sm font-medium text-gray-900 dark:text-gray-50">
                              {event.user}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant="secondary"
                            className={cn(
                              "gap-1 font-medium",
                              actionConfig.color
                            )}
                          >
                            {actionConfig.icon}
                            {event.action}
                          </Badge>
                        </TableCell>
                        <TableCell className="hidden md:table-cell">
                          <span className="text-sm text-gray-600 dark:text-gray-400">
                            {event.module}
                          </span>
                        </TableCell>
                        <TableCell>
                          <span className="max-w-[200px] truncate text-sm text-gray-600 dark:text-gray-400 sm:max-w-none">
                            {event.target}
                          </span>
                        </TableCell>
                        <TableCell className="hidden lg:table-cell">
                          <code className="rounded bg-gray-100 px-1.5 py-0.5 text-xs text-gray-700 dark:bg-gray-800 dark:text-gray-300">
                            {event.ip}
                          </code>
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant="secondary"
                            className={cn("font-medium", STATUS_CONFIG[event.status])}
                          >
                            {event.status}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    );
                  })
                )}
              </TableBody>
            </Table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between border-t px-4 py-3 dark:border-gray-800">
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Page {currentPage} of {totalPages || 1}
            </p>
            <div className="flex items-center gap-1">
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <Button
                  key={page}
                  variant={page === currentPage ? "default" : "outline"}
                  size="icon"
                  className="h-8 w-8 text-xs"
                  onClick={() => setCurrentPage(page)}
                >
                  {page}
                </Button>
              ))}
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8"
                disabled={currentPage === totalPages || totalPages === 0}
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
