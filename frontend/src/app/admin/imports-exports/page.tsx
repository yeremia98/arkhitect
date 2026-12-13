"use client";

import { useState } from "react";
import {
  Upload,
  Download,
  FileSpreadsheet,
  FileText,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Clock,
  History,
  RefreshCw,
  Plus,
  Trash2,
  Eye,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";

type Tab = "import" | "export";

interface ImportHistoryItem {
  id: string;
  date: string;
  fileName: string;
  type: string;
  rowsImported: number;
  rowsFailed: number;
  status: "success" | "failed" | "processing";
  errors?: string[];
}

interface ExportHistoryItem {
  id: string;
  date: string;
  type: string;
  format: string;
  status: "completed" | "processing" | "failed";
  fileSize: string;
}

interface ScheduledExport {
  id: string;
  dataType: string;
  format: string;
  frequency: string;
  nextRun: string;
  enabled: boolean;
}

interface ImportTemplate {
  name: string;
  description: string;
  icon: typeof FileSpreadsheet;
  format: string;
}

const importTemplates: ImportTemplate[] = [
  {
    name: "Users",
    description: "Import user accounts with roles and permissions",
    icon: FileSpreadsheet,
    format: "CSV/XLSX",
  },
  {
    name: "Products",
    description: "Import product catalog with pricing and inventory",
    icon: FileText,
    format: "CSV/XLSX",
  },
  {
    name: "Invoices",
    description: "Import invoice records with line items",
    icon: FileSpreadsheet,
    format: "CSV/XLSX",
  },
  {
    name: "Equipment",
    description: "Import equipment data with maintenance schedules",
    icon: FileText,
    format: "CSV/XLSX",
  },
];

const importHistory: ImportHistoryItem[] = [
  {
    id: "1",
    date: "2026-07-18 14:32",
    fileName: "users_july_2026.csv",
    type: "Users",
    rowsImported: 1250,
    rowsFailed: 0,
    status: "success",
  },
  {
    id: "2",
    date: "2026-07-17 09:15",
    fileName: "products_catalog.xlsx",
    type: "Products",
    rowsImported: 843,
    rowsFailed: 12,
    status: "success",
    errors: [
      "Row 45: Missing required field 'price'",
      "Row 102: Invalid SKU format",
      "Row 289: Duplicate product ID",
    ],
  },
  {
    id: "3",
    date: "2026-07-16 16:48",
    fileName: "invoices_batch_3.json",
    type: "Invoices",
    rowsImported: 0,
    rowsFailed: 320,
    status: "failed",
    errors: [
      "Row 1: Invalid JSON structure",
      "Row 5: Missing 'customer_id' field",
      "Row 12: Date format not recognized",
    ],
  },
  {
    id: "4",
    date: "2026-07-15 11:03",
    fileName: "equipment_update.csv",
    type: "Equipment",
    rowsImported: 567,
    rowsFailed: 3,
    status: "success",
    errors: [
      "Row 89: Unknown equipment category",
      "Row 234: Maintenance date in the past",
      "Row 412: Invalid serial number format",
    ],
  },
  {
    id: "5",
    date: "2026-07-14 08:22",
    fileName: "users_partial_import.xlsx",
    type: "Users",
    rowsImported: 340,
    rowsFailed: 0,
    status: "processing",
  },
];

const exportHistory: ExportHistoryItem[] = [
  {
    id: "1",
    date: "2026-07-18 16:45",
    type: "Users",
    format: "CSV",
    status: "completed",
    fileSize: "2.4 MB",
  },
  {
    id: "2",
    date: "2026-07-17 10:30",
    type: "Invoices",
    format: "XLSX",
    status: "completed",
    fileSize: "8.1 MB",
  },
  {
    id: "3",
    date: "2026-07-16 14:12",
    type: "Products",
    format: "PDF",
    status: "completed",
    fileSize: "3.7 MB",
  },
  {
    id: "4",
    date: "2026-07-15 09:55",
    type: "Reports",
    format: "JSON",
    status: "processing",
    fileSize: "—",
  },
  {
    id: "5",
    date: "2026-07-14 13:20",
    type: "Transactions",
    format: "CSV",
    status: "failed",
    fileSize: "—",
  },
];

const scheduledExports: ScheduledExport[] = [
  {
    id: "1",
    dataType: "Users",
    format: "CSV",
    frequency: "Daily",
    nextRun: "2026-07-19 00:00",
    enabled: true,
  },
  {
    id: "2",
    dataType: "Invoices",
    format: "XLSX",
    frequency: "Weekly",
    nextRun: "2026-07-21 00:00",
    enabled: true,
  },
  {
    id: "3",
    dataType: "Reports",
    format: "PDF",
    frequency: "Monthly",
    nextRun: "2026-08-01 00:00",
    enabled: false,
  },
  {
    id: "4",
    dataType: "Transactions",
    format: "JSON",
    frequency: "Daily",
    nextRun: "2026-07-19 00:00",
    enabled: true,
  },
];

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    success:
      "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-500/20",
    completed:
      "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-500/20",
    failed:
      "bg-red-500/15 text-red-700 dark:text-red-400 border-red-500/20",
    processing:
      "bg-amber-500/15 text-amber-700 dark:text-amber-400 border-amber-500/20",
  };

  const icons: Record<string, typeof CheckCircle2> = {
    success: CheckCircle2,
    completed: CheckCircle2,
    failed: XCircle,
    processing: Clock,
  };

  const Icon = icons[status] || AlertCircle;

  return (
    <Badge
      variant="outline"
      className={cn("gap-1.5 font-medium capitalize", styles[status])}
    >
      <Icon className="h-3.5 w-3.5" />
      {status}
    </Badge>
  );
}

export default function ImportsExportsPage() {
  const [activeTab, setActiveTab] = useState<Tab>("import");
  const [selectedImport, setSelectedImport] =
    useState<ImportHistoryItem | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [scheduledExportsState, setScheduledExportsState] =
    useState(scheduledExports);
  const [exportDataType, setExportDataType] = useState("");
  const [exportFormat, setExportFormat] = useState("");

  const toggleScheduled = (id: string) => {
    setScheduledExportsState((prev) =>
      prev.map((s) => (s.id === id ? { ...s, enabled: !s.enabled } : s))
    );
  };

  const viewDetails = (item: ImportHistoryItem) => {
    setSelectedImport(item);
    setDetailOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight dark:text-white">
            Imports &amp; Exports
          </h1>
          <p className="text-sm text-muted-foreground">
            Manage data imports, exports, and scheduled transfers
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="gap-2">
            <History className="h-4 w-4" />
            Activity Log
          </Button>
          <Button size="sm" className="gap-2">
            <RefreshCw className="h-4 w-4" />
            Refresh
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 rounded-lg bg-muted p-1 w-fit">
        {(["import", "export"] as Tab[]).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={cn(
              "rounded-md px-6 py-2 text-sm font-medium transition-all",
              activeTab === tab
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {tab === "import" ? (
              <span className="flex items-center gap-2">
                <Upload className="h-4 w-4" />
                Import
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <Download className="h-4 w-4" />
                Export
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Import Tab */}
      {activeTab === "import" && (
        <div className="space-y-6">
          {/* Upload Dropzone */}
          <Card
            className={cn(
              "border-2 border-dashed transition-colors",
              dragOver
                ? "border-primary bg-primary/5"
                : "border-muted-foreground/25 hover:border-muted-foreground/50"
            )}
            onDragOver={(e) => {
              e.preventDefault();
              setDragOver(true);
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragOver(false);
            }}
          >
            <CardContent className="flex flex-col items-center justify-center py-16">
              <div
                className={cn(
                  "mb-4 rounded-full p-4 transition-colors",
                  dragOver ? "bg-primary/10" : "bg-muted"
                )}
              >
                <Upload
                  className={cn(
                    "h-10 w-10 transition-colors",
                    dragOver ? "text-primary" : "text-muted-foreground"
                  )}
                />
              </div>
              <p className="text-lg font-medium dark:text-white">
                Click to browse or drop file here
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Supported formats:{" "}
                <span className="font-medium">CSV</span>,{" "}
                <span className="font-medium">XLSX</span>,{" "}
                <span className="font-medium">JSON</span>
              </p>
              <Button variant="outline" className="mt-6 gap-2">
                <Plus className="h-4 w-4" />
                Select File
              </Button>
            </CardContent>
          </Card>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* Import Templates */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <FileSpreadsheet className="h-5 w-5" />
                  Import Templates
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {importTemplates.map((template) => {
                  const Icon = template.icon;
                  return (
                    <div
                      key={template.name}
                      className="flex items-center justify-between rounded-lg border p-3 transition-colors hover:bg-muted/50"
                    >
                      <div className="flex items-center gap-3">
                        <div className="rounded-md bg-muted p-2">
                          <Icon className="h-4 w-4 text-muted-foreground" />
                        </div>
                        <div>
                          <p className="text-sm font-medium dark:text-white">
                            {template.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {template.description}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="secondary" className="text-xs">
                          {template.format}
                        </Badge>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>

            {/* Import Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <AlertCircle className="h-5 w-5" />
                  Import Statistics
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Total Imports</span>
                    <span className="font-semibold dark:text-white">47</span>
                  </div>
                  <Progress value={100} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Successful</span>
                    <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                      41
                    </span>
                  </div>
                  <Progress value={87} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Failed</span>
                    <span className="font-semibold text-red-600 dark:text-red-400">
                      4
                    </span>
                  </div>
                  <Progress value={9} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Processing</span>
                    <span className="font-semibold text-amber-600 dark:text-amber-400">
                      2
                    </span>
                  </div>
                  <Progress value={4} className="h-2" />
                </div>
                <div className="rounded-lg bg-muted/50 p-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">
                      Total Rows Imported
                    </span>
                    <span className="font-bold dark:text-white">156,842</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Import History */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-base">
                <History className="h-5 w-5" />
                Import History
              </CardTitle>
              <div className="flex gap-2">
                <Input
                  placeholder="Search imports..."
                  className="h-9 w-64"
                />
                <Select defaultValue="all">
                  <SelectTrigger className="h-9 w-32">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="success">Success</SelectItem>
                    <SelectItem value="failed">Failed</SelectItem>
                    <SelectItem value="processing">Processing</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>File Name</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead className="text-right">Rows Imported</TableHead>
                    <TableHead className="text-right">Rows Failed</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {importHistory.map((item) => (
                    <TableRow
                      key={item.id}
                      className="transition-colors hover:bg-muted/50"
                    >
                      <TableCell className="text-sm text-muted-foreground">
                        {item.date}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <FileSpreadsheet className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm font-medium dark:text-white">
                            {item.fileName}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary" className="text-xs">
                          {item.type}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right text-sm font-medium dark:text-white">
                        {item.rowsImported.toLocaleString()}
                      </TableCell>
                      <TableCell className="text-right">
                        <span
                          className={cn(
                            "text-sm font-medium",
                            item.rowsFailed > 0
                              ? "text-red-600 dark:text-red-400"
                              : "text-muted-foreground"
                          )}
                        >
                          {item.rowsFailed.toLocaleString()}
                        </span>
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={item.status} />
                      </TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="gap-1.5"
                          onClick={() => viewDetails(item)}
                        >
                          <Eye className="h-3.5 w-3.5" />
                          View Details
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Import Detail Dialog */}
          <Dialog open={detailOpen} onOpenChange={setDetailOpen}>
            <DialogContent className="max-w-lg">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <FileSpreadsheet className="h-5 w-5" />
                  Import Details
                </DialogTitle>
              </DialogHeader>
              {selectedImport && (
                <div className="space-y-5">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <p className="text-xs text-muted-foreground">File Name</p>
                      <p className="text-sm font-medium dark:text-white">
                        {selectedImport.fileName}
                      </p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs text-muted-foreground">Timestamp</p>
                      <p className="text-sm font-medium dark:text-white">
                        {selectedImport.date}
                      </p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs text-muted-foreground">Type</p>
                      <Badge variant="secondary">{selectedImport.type}</Badge>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs text-muted-foreground">Status</p>
                      <StatusBadge status={selectedImport.status} />
                    </div>
                  </div>

                  <div className="rounded-lg bg-muted/50 p-4">
                    <p className="mb-3 text-sm font-medium dark:text-white">
                      Rows Summary
                    </p>
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <p className="text-2xl font-bold dark:text-white">
                          {(
                            selectedImport.rowsImported +
                            selectedImport.rowsFailed
                          ).toLocaleString()}
                        </p>
                        <p className="text-xs text-muted-foreground">Total</p>
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                          {selectedImport.rowsImported.toLocaleString()}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Imported
                        </p>
                      </div>
                      <div>
                        <p
                          className={cn(
                            "text-2xl font-bold",
                            selectedImport.rowsFailed > 0
                              ? "text-red-600 dark:text-red-400"
                              : "text-muted-foreground"
                          )}
                        >
                          {selectedImport.rowsFailed.toLocaleString()}
                        </p>
                        <p className="text-xs text-muted-foreground">Failed</p>
                      </div>
                    </div>
                  </div>

                  {selectedImport.errors && selectedImport.errors.length > 0 && (
                    <div className="space-y-2">
                      <p className="text-sm font-medium dark:text-white">
                        Error Log
                      </p>
                      <div className="max-h-40 space-y-1.5 overflow-y-auto rounded-lg border bg-muted/30 p-3">
                        {selectedImport.errors.map((error, i) => (
                          <div
                            key={i}
                            className="flex items-start gap-2 text-sm"
                          >
                            <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-red-500" />
                            <span className="text-muted-foreground">
                              {error}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <DialogFooter>
                    <Button
                      variant="outline"
                      onClick={() => setDetailOpen(false)}
                    >
                      Close
                    </Button>
                    {selectedImport.status === "failed" && (
                      <Button className="gap-2">
                        <RefreshCw className="h-4 w-4" />
                        Retry Import
                      </Button>
                    )}
                  </DialogFooter>
                </div>
              )}
            </DialogContent>
          </Dialog>
        </div>
      )}

      {/* Export Tab */}
      {activeTab === "export" && (
        <div className="space-y-6">
          {/* Export Form */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Download className="h-5 w-5" />
                Create Export
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium dark:text-white">
                    Data Type
                  </label>
                  <Select value={exportDataType} onValueChange={(v) => v && setExportDataType(v)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select data type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="users">Users</SelectItem>
                      <SelectItem value="invoices">Invoices</SelectItem>
                      <SelectItem value="products">Products</SelectItem>
                      <SelectItem value="equipment">Equipment</SelectItem>
                      <SelectItem value="reports">Reports</SelectItem>
                      <SelectItem value="transactions">Transactions</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium dark:text-white">
                    Format
                  </label>
                  <Select value={exportFormat} onValueChange={(v) => v && setExportFormat(v)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select format" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="csv">CSV</SelectItem>
                      <SelectItem value="xlsx">XLSX</SelectItem>
                      <SelectItem value="pdf">PDF</SelectItem>
                      <SelectItem value="json">JSON</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium dark:text-white">
                    Date From
                  </label>
                  <Input type="date" defaultValue="2026-07-01" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium dark:text-white">
                    Date To
                  </label>
                  <Input type="date" defaultValue="2026-07-19" />
                </div>
              </div>
              <div className="mt-4 flex justify-end">
                <Button className="gap-2">
                  <Download className="h-4 w-4" />
                  Generate Export
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Export History */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-base">
                <History className="h-5 w-5" />
                Export History
              </CardTitle>
              <div className="flex gap-2">
                <Input
                  placeholder="Search exports..."
                  className="h-9 w-64"
                />
                <Select defaultValue="all">
                  <SelectTrigger className="h-9 w-32">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="processing">Processing</SelectItem>
                    <SelectItem value="failed">Failed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Format</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">File Size</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {exportHistory.map((item) => (
                    <TableRow
                      key={item.id}
                      className="transition-colors hover:bg-muted/50"
                    >
                      <TableCell className="text-sm text-muted-foreground">
                        {item.date}
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary" className="text-xs">
                          {item.type}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <span className="text-sm font-medium dark:text-white">
                          {item.format}
                        </span>
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={item.status} />
                      </TableCell>
                      <TableCell className="text-right text-sm text-muted-foreground">
                        {item.fileSize}
                      </TableCell>
                      <TableCell className="text-right">
                        {item.status === "completed" ? (
                          <Button
                            variant="ghost"
                            size="sm"
                            className="gap-1.5"
                          >
                            <Download className="h-3.5 w-3.5" />
                            Download
                          </Button>
                        ) : item.status === "processing" ? (
                          <Button
                            variant="ghost"
                            size="sm"
                            disabled
                            className="gap-1.5"
                          >
                            <Clock className="h-3.5 w-3.5 animate-spin" />
                            Processing
                          </Button>
                        ) : (
                          <Button
                            variant="ghost"
                            size="sm"
                            className="gap-1.5"
                          >
                            <RefreshCw className="h-3.5 w-3.5" />
                            Retry
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Scheduled Exports */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-base">
                <Clock className="h-5 w-5" />
                Scheduled Exports
              </CardTitle>
              <Button variant="outline" size="sm" className="gap-2">
                <Plus className="h-4 w-4" />
                New Schedule
              </Button>
            </CardHeader>
            <CardContent className="space-y-3">
              {scheduledExportsState.map((schedule) => (
                <div
                  key={schedule.id}
                  className={cn(
                    "flex items-center justify-between rounded-lg border p-4 transition-colors hover:bg-muted/50",
                    !schedule.enabled && "opacity-60"
                  )}
                >
                  <div className="flex items-center gap-4">
                    <div className="rounded-md bg-muted p-2">
                      <FileSpreadsheet className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="text-sm font-medium dark:text-white">
                        {schedule.dataType} Export
                      </p>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <span>
                          Format: <span className="font-medium">{schedule.format}</span>
                        </span>
                        <span>•</span>
                        <span>
                          Frequency:{" "}
                          <span className="font-medium">{schedule.frequency}</span>
                        </span>
                        <span>•</span>
                        <span>
                          Next Run:{" "}
                          <span className="font-medium">{schedule.nextRun}</span>
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => toggleScheduled(schedule.id)}
                      className={cn(
                        "relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors",
                        schedule.enabled
                          ? "bg-primary"
                          : "bg-input"
                      )}
                    >
                      <span
                        className={cn(
                          "pointer-events-none inline-block h-5 w-5 rounded-full bg-background shadow-lg ring-0 transition-transform",
                          schedule.enabled
                            ? "translate-x-5"
                            : "translate-x-0"
                        )}
                      />
                    </button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
