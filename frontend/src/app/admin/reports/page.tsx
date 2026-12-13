"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  FileText,
  Download,
  Filter,
  BarChart3,
  PieChart,
  Calendar,
  Clock,
  TrendingUp,
  TrendingDown,
  FileSpreadsheet,
  File,
  ArrowUpRight,
  RefreshCw,
} from "lucide-react";
import { cn } from "@/lib/utils";

const datePresets = ["Today", "7 Days", "30 Days", "This Month"] as const;

const reportTypes = ["Financial", "Sales", "Operations", "HR", "Equipment"] as const;

const statusOptions = ["All", "Completed", "Pending", "Failed"] as const;

const stats = [
  {
    label: "Total Reports",
    value: "1,284",
    change: "+12.5%",
    trend: "up" as const,
    icon: FileText,
    color: "text-blue-600 dark:text-blue-400",
    bg: "bg-blue-100 dark:bg-blue-950",
  },
  {
    label: "Generated This Month",
    value: "98",
    change: "+8.2%",
    trend: "up" as const,
    icon: BarChart3,
    color: "text-emerald-600 dark:text-emerald-400",
    bg: "bg-emerald-100 dark:bg-emerald-950",
  },
  {
    label: "Avg Processing Time",
    value: "2.4s",
    change: "-15.3%",
    trend: "down" as const,
    icon: Clock,
    color: "text-amber-600 dark:text-amber-400",
    bg: "bg-amber-100 dark:bg-amber-950",
  },
  {
    label: "Most Used Type",
    value: "Financial",
    change: "342 reports",
    trend: "up" as const,
    icon: PieChart,
    color: "text-purple-600 dark:text-purple-400",
    bg: "bg-purple-100 dark:bg-purple-950",
  },
];

const revenueByMonth = [
  { month: "Jan", value: 4200 },
  { month: "Feb", value: 5800 },
  { month: "Mar", value: 3900 },
  { month: "Apr", value: 7200 },
  { month: "May", value: 6100 },
  { month: "Jun", value: 8400 },
  { month: "Jul", value: 7600 },
  { month: "Aug", value: 9100 },
  { month: "Sep", value: 6800 },
  { month: "Oct", value: 8200 },
  { month: "Nov", value: 7500 },
  { month: "Dec", value: 9800 },
];

const reports = [
  {
    id: 1,
    name: "Q4 Financial Summary",
    type: "Financial",
    dateRange: "Oct 1 – Dec 31, 2025",
    status: "Completed",
  },
  {
    id: 2,
    name: "Monthly Sales Dashboard",
    type: "Sales",
    dateRange: "Dec 1 – Dec 31, 2025",
    status: "Completed",
  },
  {
    id: 3,
    name: "Equipment Utilization Report",
    type: "Equipment",
    dateRange: "Nov 1 – Nov 30, 2025",
    status: "Pending",
  },
  {
    id: 4,
    name: "HR Payroll Analysis",
    type: "HR",
    dateRange: "Dec 1 – Dec 31, 2025",
    status: "Completed",
  },
  {
    id: 5,
    name: "Operations Efficiency Review",
    type: "Operations",
    dateRange: "Oct 1 – Dec 31, 2025",
    status: "Failed",
  },
  {
    id: 6,
    name: "Annual Revenue Breakdown",
    type: "Financial",
    dateRange: "Jan 1 – Dec 31, 2025",
    status: "Completed",
  },
  {
    id: 7,
    name: "Regional Sales Comparison",
    type: "Sales",
    dateRange: "Q4 2025",
    status: "Pending",
  },
  {
    id: 8,
    name: "Workforce Headcount Report",
    type: "HR",
    dateRange: "Dec 2025",
    status: "Completed",
  },
];

const statusStyles: Record<string, string> = {
  Completed:
    "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300",
  Pending:
    "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300",
  Failed:
    "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300",
};

export default function ReportBuilderPage() {
  const [activePreset, setActivePreset] = useState<string>("30 Days");
  const [reportType, setReportType] = useState<string>("Financial");
  const [statusFilter, setStatusFilter] = useState<string>("All");

  const maxRevenue = Math.max(...revenueByMonth.map((r) => r.value));

  const filteredReports = reports.filter(
    (r) => statusFilter === "All" || r.status === statusFilter
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          Report Builder
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Generate and export custom reports
        </p>
      </div>

      {/* Filter Bar */}
      <Card className="border-slate-200 dark:border-slate-800">
        <CardContent className="pt-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end">
            {/* Date Range Presets */}
            <div className="space-y-2">
              <label className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Date Range
              </label>
              <div className="flex gap-1.5">
                {datePresets.map((preset) => (
                  <Button
                    key={preset}
                    variant={activePreset === preset ? "default" : "outline"}
                    size="sm"
                    className={cn(
                      "text-xs",
                      activePreset === preset &&
                        "bg-slate-900 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
                    )}
                    onClick={() => setActivePreset(preset)}
                  >
                    <Calendar className="mr-1 h-3 w-3" />
                    {preset}
                  </Button>
                ))}
              </div>
            </div>

            {/* Report Type */}
            <div className="space-y-2">
              <label className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Report Type
              </label>
              <Select value={reportType} onValueChange={(v) => v && setReportType(v)}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {reportTypes.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Status */}
            <div className="space-y-2">
              <label className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Status
              </label>
              <Select value={statusFilter} onValueChange={(v) => v && setStatusFilter(v)}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {statusOptions.map((s) => (
                    <SelectItem key={s} value={s}>
                      {s}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Generate */}
            <Button className="ml-auto gap-2 bg-slate-900 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200">
              <Filter className="h-4 w-4" />
              Generate
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          const TrendIcon =
            stat.trend === "up" ? TrendingUp : TrendingDown;
          return (
            <Card
              key={stat.label}
              className="group border-slate-200 transition-all hover:shadow-md dark:border-slate-800"
            >
              <CardContent className="pt-6">
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {stat.label}
                    </p>
                    <p className="text-2xl font-bold text-slate-900 dark:text-white">
                      {stat.value}
                    </p>
                    <div className="flex items-center gap-1">
                      <TrendIcon
                        className={cn(
                          "h-3 w-3",
                          stat.trend === "up"
                            ? "text-emerald-500"
                            : "text-red-500"
                        )}
                      />
                      <span
                        className={cn(
                          "text-xs font-medium",
                          stat.trend === "up"
                            ? "text-emerald-600 dark:text-emerald-400"
                            : "text-red-600 dark:text-red-400"
                        )}
                      >
                        {stat.change}
                      </span>
                    </div>
                  </div>
                  <div
                    className={cn(
                      "rounded-xl p-3 transition-transform group-hover:scale-110",
                      stat.bg
                    )}
                  >
                    <Icon className={cn("h-5 w-5", stat.color)} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Chart Area */}
      <Card className="border-slate-200 dark:border-slate-800">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-base font-semibold text-slate-900 dark:text-white">
            Revenue by Month
          </CardTitle>
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-slate-900 dark:bg-white" />
            Revenue (USD)
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-end gap-2 h-56">
            {revenueByMonth.map((item) => {
              const height = (item.value / maxRevenue) * 100;
              return (
                <div
                  key={item.month}
                  className="group/bar flex flex-1 flex-col items-center gap-2"
                >
                  <span className="text-[10px] font-medium text-slate-500 opacity-0 transition-opacity group-hover/bar:opacity-100 dark:text-slate-400">
                    ${(item.value / 1000).toFixed(1)}k
                  </span>
                  <div
                    className="w-full rounded-t-md bg-slate-900 transition-all duration-300 hover:bg-slate-700 dark:bg-white dark:hover:bg-slate-300"
                    style={{ height: `${height}%` }}
                  />
                  <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
                    {item.month}
                  </span>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Results Table */}
      <Card className="border-slate-200 dark:border-slate-800">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-base font-semibold text-slate-900 dark:text-white">
            Generated Reports
          </CardTitle>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="gap-1.5 text-xs">
              <File className="h-3.5 w-3.5" />
              PDF
            </Button>
            <Button variant="outline" size="sm" className="gap-1.5 text-xs">
              <FileSpreadsheet className="h-3.5 w-3.5" />
              Excel
            </Button>
            <Button variant="outline" size="sm" className="gap-1.5 text-xs">
              <FileText className="h-3.5 w-3.5" />
              CSV
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <RefreshCw className="h-3.5 w-3.5" />
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="text-xs font-semibold">
                    Report Name
                  </TableHead>
                  <TableHead className="text-xs font-semibold">
                    Type
                  </TableHead>
                  <TableHead className="text-xs font-semibold">
                    Date Range
                  </TableHead>
                  <TableHead className="text-xs font-semibold">
                    Status
                  </TableHead>
                  <TableHead className="text-right text-xs font-semibold">
                    Actions
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredReports.map((report) => (
                  <TableRow
                    key={report.id}
                    className="group cursor-pointer transition-colors hover:bg-slate-50 dark:hover:bg-slate-900/50"
                  >
                    <TableCell className="font-medium text-slate-900 dark:text-white">
                      {report.name}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="secondary"
                        className="text-xs font-medium"
                      >
                        {report.type}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm text-slate-500 dark:text-slate-400">
                      {report.dateRange}
                    </TableCell>
                    <TableCell>
                      <Badge
                        className={cn(
                          "text-xs font-medium",
                          statusStyles[report.status]
                        )}
                      >
                        {report.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="gap-1.5 text-xs text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                      >
                        <Download className="h-3.5 w-3.5" />
                        Download
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
                {filteredReports.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={5} className="h-24 text-center">
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        No reports found matching your filters.
                      </p>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
