"use client"

import { useState, useMemo, useRef, useEffect, type ReactNode } from "react"
import {
  ChevronUp, ChevronDown, ChevronsUpDown, ChevronLeft, ChevronRight,
  Search, Download, FileText, Printer, Check, X, EyeOff,
  ArrowUpDown, Sheet, Loader2, Filter, ListFilter, RotateCcw
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select"

export interface Column<T> {
  key: string
  header: string
  render?: (row: T) => ReactNode
  sortable?: boolean
  hideable?: boolean
  hidden?: boolean
  align?: "left" | "center" | "right"
  width?: string
}

export interface FilterConfig {
  key: string
  label: string
  type: "select" | "text" | "date" | "boolean" | "number"
  options?: { label: string; value: string }[]
  placeholder?: string
}

interface DataTableProps<T> {
  columns: Column<T>[]
  data: T[]
  pageSize?: number
  pageSizeOptions?: number[]
  searchable?: boolean
  searchPlaceholder?: string
  searchKeys?: (keyof T | ((row: T) => string))[]
  filters?: FilterConfig[]
  selectable?: boolean
  onSelectionChange?: (selected: T[]) => void
  idKey?: keyof T
  loading?: boolean
  emptyMessage?: string
  title?: string
  exportFilename?: string
  toolbarExtra?: ReactNode
  className?: string
}

function exportCSV<T>(rows: T[], columns: Column<T>[], filename: string) {
  const headers = columns.map(c => `"${c.header}"`).join(",")
  const csvRows = rows.map(row =>
    columns.map(c => {
      const val = c.render ? stripTags(String(c.render(row) ?? "")) : String(row[c.key as keyof T] ?? "")
      return `"${val.replace(/"/g, '""')}"`
    }).join(",")
  )
  const csv = [headers, ...csvRows].join("\n")
  const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" })
  download(blob, `${filename}.csv`)
}

function exportXLSX<T>(rows: T[], columns: Column<T>[], filename: string) {
  const headers = columns.map(c => c.header)
  const data = rows.map(row =>
    columns.map(c => {
      if (c.render) {
        const rendered = c.render(row)
        return typeof rendered === "string" ? rendered : String(rendered ?? "")
      }
      return String(row[c.key as keyof T] ?? "")
    })
  )
  let xml = `<?xml version="1.0" encoding="UTF-8"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"
 xmlns:o="urn:schemas-microsoft-com:office:office"
 xmlns:x="urn:schemas-microsoft-com:office:excel"
 xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">
 <Styles>
  <Style ss:ID="Default" ss:Name="Normal">
   <Font ss:FontName="Calibri" ss:Size="11"/>
   <Alignment ss:Horizontal="Left"/>
  </Style>
  <Style ss:ID="header">
   <Font ss:FontName="Calibri" ss:Size="11" ss:Bold="1"/>
   <Interior ss:Color="#4472C4" ss:Pattern="Solid"/>
   <Font ss:Color="#FFFFFF"/>
  </Style>
 </Styles>
 <Worksheet ss:Name="Data">
  <Table>`
  xml += `\n   <Row>${headers.map(h => `<Cell ss:StyleID="header"><Data ss:Type="String">${escapeXML(h)}</Data></Cell>`).join("")}</Row>`
  for (const row of data) {
    xml += `\n   <Row>${row.map(c => `<Cell><Data ss:Type="String">${escapeXML(String(c))}</Data></Cell>`).join("")}</Row>`
  }
  xml += `\n  </Table>
 </Worksheet>
</Workbook>`
  const blob = new Blob([xml], { type: "application/vnd.ms-excel" })
  download(blob, `${filename}.xlsx`)
}

function exportPrint<T>(rows: T[], columns: Column<T>[], title: string) {
  const win = window.open("", "_blank")
  if (!win) return
  const headers = columns.map(c => c.header)
  const data = rows.map(row =>
    columns.map(c => {
      if (c.render) {
        const rendered = c.render(row)
        return typeof rendered === "string" ? rendered : stripTags(String(rendered ?? ""))
      }
      return String(row[c.key as keyof T] ?? "")
    })
  )
  win.document.write(`<!DOCTYPE html><html><head><title>${title}</title>
<style>body{font-family:Arial,sans-serif;padding:20px}
h1{font-size:18px;margin-bottom:16px}
table{width:100%;border-collapse:collapse;font-size:12px}
th{background:#4472C4;color:#fff;padding:8px 10px;text-align:left;font-weight:600}
td{padding:6px 10px;border-bottom:1px solid #ddd}
tr:nth-child(even){background:#f8f9fa}
@media print{body{padding:0}}
</style></head><body>
<h1>${title}</h1>
<table><thead><tr>${headers.map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>
${data.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}
</tbody></table>
<script>window.print()</script></body></html>`)
  win.document.close()
}

function download(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement("a")
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

function escapeXML(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")
}

function stripTags(s: string) {
  return s.replace(/<[^>]*>/g, "").trim()
}

export default function DataTable<T>({
  columns: allColumns,
  data,
  pageSize: defaultPageSize = 10,
  pageSizeOptions = [5, 10, 25, 50, 100],
  searchable = true,
  searchPlaceholder = "Cari...",
  searchKeys,
  filters,
  selectable = false,
  onSelectionChange,
  idKey = "id" as keyof T,
  loading = false,
  emptyMessage = "Tidak ada data",
  title = "Data",
  exportFilename = "export",
  toolbarExtra,
  className,
}: DataTableProps<T>) {
  const [globalFilter, setGlobalFilter] = useState("")
  const [sortKey, setSortKey] = useState<string | null>(null)
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc")
  const [page, setPage] = useState(0)
  const [pageSize, setPageSize] = useState(defaultPageSize)
  const [selected, setSelected] = useState<Set<string>>(new Set())
  const [columnMenu, setColumnMenu] = useState(false)
  const [showFilters, setShowFilters] = useState(false)
  const [filterValues, setFilterValues] = useState<Record<string, string>>({})
  const menuRef = useRef<HTMLDivElement>(null)
  const filterRef = useRef<HTMLDivElement>(null)

  const columns = useMemo(() => allColumns.filter(c => !c.hidden), [allColumns])

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setColumnMenu(false)
      }
      if (filterRef.current && !filterRef.current.contains(e.target as Node)) {
        setShowFilters(false)
      }
    }
    document.addEventListener("mousedown", handleClick)
    return () => document.removeEventListener("mousedown", handleClick)
  }, [])

  const searched = useMemo(() => {
    if (!globalFilter) return data
    const q = globalFilter.toLowerCase()
    return data.filter(row => {
      if (searchKeys) {
        return searchKeys.some(key => {
          if (typeof key === "function") {
            return String(key(row)).toLowerCase().includes(q)
          }
          return String(row[key] ?? "").toLowerCase().includes(q)
        })
      }
      return Object.values(row as Record<string, unknown>).some(val => String(val ?? "").toLowerCase().includes(q))
    })
  }, [data, globalFilter, searchKeys])

  const filtered = useMemo(() => {
    if (Object.keys(filterValues).length === 0) return searched
    if (Object.values(filterValues).every(v => !v)) return searched
    return searched.filter(row => {
      return Object.entries(filterValues).every(([key, val]) => {
        if (!val) return true
        const rowVal = String(row[key as keyof T] ?? "").toLowerCase()
        const filterVal = val.toLowerCase()
        return rowVal === filterVal || rowVal.includes(filterVal)
      })
    })
  }, [searched, filterValues])

  const sorted = useMemo(() => {
    if (!sortKey) return filtered
    return [...filtered].sort((a, b) => {
      const col = allColumns.find(c => c.key === sortKey)
      let aVal: string
      let bVal: string
      if (col?.render) {
        aVal = stripTags(String(col.render(a) ?? ""))
        bVal = stripTags(String(col.render(b) ?? ""))
      } else {
        aVal = String(a[sortKey as keyof T] ?? "")
        bVal = String(b[sortKey as keyof T] ?? "")
      }
      const cmp = aVal.localeCompare(bVal, undefined, { numeric: true })
      return sortDir === "asc" ? cmp : -cmp
    })
  }, [filtered, sortKey, sortDir, allColumns])

  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize))
  const safePage = Math.min(page, totalPages - 1)
  const paginated = sorted.slice(safePage * pageSize, (safePage + 1) * pageSize)

  function handleSort(key: string) {
    if (sortKey === key) {
      setSortDir(d => (d === "asc" ? "desc" : "asc"))
    } else {
      setSortKey(key)
      setSortDir("asc")
    }
  }

  function toggleAll() {
    if (selected.size === paginated.length) {
      setSelected(new Set())
      onSelectionChange?.([])
    } else {
      const all = new Set(paginated.map(r => String(r[idKey])))
      setSelected(all)
      onSelectionChange?.(paginated)
    }
  }

  function toggleOne(id: string, row: T) {
    const next = new Set(selected)
    if (next.has(id)) next.delete(id)
    else next.add(id)
    setSelected(next)
    if (onSelectionChange) {
      onSelectionChange(data.filter(r => next.has(String(r[idKey]))))
    }
  }

  const handleExportCSV = () => exportCSV(sorted, columns, exportFilename)
  const handleExportXLSX = () => exportXLSX(sorted, columns, exportFilename)
  const handlePrint = () => exportPrint(sorted, columns, title)

  return (
    <div className={cn("space-y-4", className)}>
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {searchable && (
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/60 pointer-events-none" />
              <Input
                placeholder={searchPlaceholder}
                value={globalFilter}
                onChange={e => { setGlobalFilter(e.target.value); setPage(0) }}
                className="h-8 w-56 pl-8 text-sm"
              />
            </div>
          )}
          {toolbarExtra}
        </div>
        <div className="flex items-center gap-1.5">
          {/* Filter */}
          {filters && filters.length > 0 && (
            <div className="relative" ref={filterRef}>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowFilters(!showFilters)}
                className={cn(
                  "h-8 gap-1.5 text-xs border-violet-200 text-violet-600 hover:bg-violet-50 hover:text-violet-700 dark:border-violet-800/50 dark:text-violet-400 dark:hover:bg-violet-950/30",
                  Object.values(filterValues).some(v => v) && "ring-2 ring-violet-300 dark:ring-violet-700"
                )}
              >
                <Filter className="h-3.5 w-3.5" />
                Filter
                {Object.values(filterValues).some(v => v) && (
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-violet-500 text-[9px] font-bold text-white">
                    {Object.values(filterValues).filter(v => v).length}
                  </span>
                )}
              </Button>
              {showFilters && (
                <div className="absolute right-0 top-full mt-1 z-50 min-w-56 rounded-xl border bg-popover p-3 shadow-lg ring-1 ring-foreground/10">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-semibold text-foreground">Filter Data</span>
                    <button
                      onClick={() => { setFilterValues({}); setShowFilters(false); setPage(0) }}
                      className="flex items-center gap-1 text-[11px] text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <RotateCcw className="h-3 w-3" />
                      Reset
                    </button>
                  </div>
                  <div className="space-y-2.5">
                    {filters.map(f => (
                      <div key={f.key}>
                        <label className="block text-[11px] font-medium text-muted-foreground mb-1">{f.label}</label>
                        {f.type === "select" && f.options ? (
                          <select
                            value={filterValues[f.key] ?? ""}
                            onChange={e => { setFilterValues(prev => ({ ...prev, [f.key]: e.target.value })); setPage(0) }}
                            className="w-full h-7 rounded-lg border border-input bg-transparent px-2 text-xs text-foreground outline-none focus:border-ring focus:ring-2 focus:ring-ring/30 transition-colors"
                          >
                            <option value="">Semua</option>
                            {f.options.map(o => (
                              <option key={o.value} value={o.value}>{o.label}</option>
                            ))}
                          </select>
                        ) : f.type === "boolean" ? (
                          <select
                            value={filterValues[f.key] ?? ""}
                            onChange={e => { setFilterValues(prev => ({ ...prev, [f.key]: e.target.value })); setPage(0) }}
                            className="w-full h-7 rounded-lg border border-input bg-transparent px-2 text-xs text-foreground outline-none focus:border-ring focus:ring-2 focus:ring-ring/30 transition-colors"
                          >
                            <option value="">Semua</option>
                            <option value="true">Ya</option>
                            <option value="false">Tidak</option>
                          </select>
                        ) : (
                          <input
                            type={f.type === "number" ? "number" : f.type === "date" ? "date" : "text"}
                            value={filterValues[f.key] ?? ""}
                            onChange={e => { setFilterValues(prev => ({ ...prev, [f.key]: e.target.value })); setPage(0) }}
                            placeholder={f.placeholder ?? `Cari ${f.label}...`}
                            className="w-full h-7 rounded-lg border border-input bg-transparent px-2 text-xs text-foreground outline-none focus:border-ring focus:ring-2 focus:ring-ring/30 transition-colors placeholder:text-muted-foreground/50"
                          />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
          <div className="relative" ref={menuRef}>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setColumnMenu(!columnMenu)}
              className="h-8 gap-1.5 text-xs border-blue-200 text-blue-600 hover:bg-blue-50 hover:text-blue-700 dark:border-blue-800/50 dark:text-blue-400 dark:hover:bg-blue-950/30"
            >
              <EyeOff className="h-3.5 w-3.5" />
              Kolom
            </Button>
            {columnMenu && (
              <div className="absolute right-0 top-full mt-1 z-50 min-w-40 rounded-lg border bg-popover p-1.5 shadow-md ring-1 ring-foreground/10">
                {allColumns.filter(c => c.hideable).map(col => (
                  <label
                    key={col.key}
                    className="flex items-center gap-2 px-2 py-1.5 rounded-md text-sm cursor-pointer hover:bg-muted transition-colors"
                  >
                    <input
                      type="checkbox"
                      checked={!col.hidden}
                      onChange={() => {
                        col.hidden = !col.hidden
                        setColumnMenu(false)
                        // force re-render
                        setGlobalFilter(prev => prev)
                      }}
                      className="rounded border-muted-foreground/30 text-primary focus:ring-primary/30"
                    />
                    {col.header}
                  </label>
                ))}
                {allColumns.filter(c => c.hideable).length === 0 && (
                  <p className="px-2 py-1 text-xs text-muted-foreground">Semua kolom tetap</p>
                )}
              </div>
            )}
          </div>

          {/* Export */}
          <div className="flex items-center gap-1">
            <Button variant="outline" size="sm" onClick={handleExportCSV} className="h-8 gap-1.5 text-xs border-emerald-200 text-emerald-600 hover:bg-emerald-50 hover:text-emerald-700 dark:border-emerald-800/50 dark:text-emerald-400 dark:hover:bg-emerald-950/30" title="Export CSV">
              <FileText className="h-3.5 w-3.5" />
              CSV
            </Button>
            <Button variant="outline" size="sm" onClick={handleExportXLSX} className="h-8 gap-1.5 text-xs border-emerald-200 text-emerald-600 hover:bg-emerald-50 hover:text-emerald-700 dark:border-emerald-800/50 dark:text-emerald-400 dark:hover:bg-emerald-950/30" title="Export Excel">
              <Sheet className="h-3.5 w-3.5" />
              Excel
            </Button>
            <Button variant="outline" size="sm" onClick={handlePrint} className="h-8 gap-1.5 text-xs border-red-200 text-red-500 hover:bg-red-50 hover:text-red-600 dark:border-red-800/50 dark:text-red-400 dark:hover:bg-red-950/30" title="Cetak / PDF">
              <Printer className="h-3.5 w-3.5" />
              PDF
            </Button>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="relative overflow-hidden rounded-xl border">
        <div className="overflow-x-auto">
          <table className="w-full caption-bottom text-sm">
            <thead>
              <tr className="border-b bg-muted/50">
                {selectable && (
                  <th className="h-10 px-3 text-left align-middle w-10">
                    <input
                      type="checkbox"
                      checked={paginated.length > 0 && selected.size === paginated.length}
                      onChange={toggleAll}
                      className="rounded border-muted-foreground/30 text-primary focus:ring-primary/30"
                    />
                  </th>
                )}
                {columns.map(col => (
                  <th
                    key={col.key}
                    className={cn(
                      "h-10 px-3 text-left align-middle font-medium whitespace-nowrap text-foreground text-xs uppercase tracking-wider",
                      col.sortable && "cursor-pointer select-none hover:bg-muted transition-colors",
                      col.align === "center" && "text-center",
                      col.align === "right" && "text-right",
                    )}
                    style={col.width ? { width: col.width, minWidth: col.width } : undefined}
                    onClick={() => col.sortable && handleSort(col.key)}
                  >
                    <div className={cn("flex items-center gap-1", col.align === "center" && "justify-center", col.align === "right" && "justify-end")}>
                      {col.header}
                      {col.sortable && (
                        sortKey === col.key
                          ? (sortDir === "asc" ? <ChevronUp className="h-3 w-3 shrink-0" /> : <ChevronDown className="h-3 w-3 shrink-0" />)
                          : <ChevronsUpDown className="h-3 w-3 shrink-0 text-muted-foreground/40" />
                      )}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={columns.length + (selectable ? 1 : 0)} className="h-48 text-center">
                    <div className="flex flex-col items-center justify-center gap-3">
                      <Loader2 className="h-6 w-6 animate-spin text-primary" />
                      <p className="text-sm text-muted-foreground">Memuat data...</p>
                    </div>
                  </td>
                </tr>
              ) : paginated.length === 0 ? (
                <tr>
                  <td colSpan={columns.length + (selectable ? 1 : 0)} className="h-48 text-center">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <FileText className="h-8 w-8 text-muted-foreground/40" />
                      <p className="text-sm text-muted-foreground">{emptyMessage}</p>
                    </div>
                  </td>
                </tr>
              ) : (
                paginated.map((row, i) => {
                  const id = String(row[idKey])
                  const isSelected = selected.has(id)
                  return (
                    <tr
                      key={id}
                      className={cn(
                        "border-b transition-colors hover:bg-muted/50",
                        isSelected && "bg-primary/5"
                      )}
                    >
                      {selectable && (
                        <td className="px-3 py-2 align-middle w-10">
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => toggleOne(id, row)}
                            className="rounded border-muted-foreground/30 text-primary focus:ring-primary/30"
                          />
                        </td>
                      )}
                      {columns.map(col => (
                        <td
                          key={col.key}
                          className={cn(
                            "px-3 py-2 align-middle whitespace-nowrap",
                            col.align === "center" && "text-center",
                            col.align === "right" && "text-right",
                          )}
                        >
                          {col.render ? col.render(row) : String(row[col.key as keyof T] ?? "")}
                        </td>
                      ))}
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span>Baris per halaman:</span>
          <Select
            value={String(pageSize)}
            onValueChange={v => { setPageSize(Number(v)); setPage(0) }}
          >
            <SelectTrigger className="h-7 w-16 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {pageSizeOptions.map(opt => (
                <SelectItem key={opt} value={String(opt)}>{opt}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <span className="ml-2">
            {sorted.length === 0
              ? "0 data"
              : `${safePage * pageSize + 1}-${Math.min((safePage + 1) * pageSize, sorted.length)} dari ${sorted.length}`
            }
          </span>
        </div>
        <div className="flex items-center gap-1">
          <Button
            variant="outline"
            size="sm"
            disabled={safePage === 0}
            onClick={() => setPage(0)}
            className="h-7 w-7 p-0"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            <span className="sr-only">First</span>
          </Button>
          <Button
            variant="outline"
            size="sm"
            disabled={safePage === 0}
            onClick={() => setPage(safePage - 1)}
            className="h-7 w-7 p-0"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            <span className="sr-only">Previous</span>
          </Button>
          {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
            const start = Math.max(0, Math.min(safePage - 2, totalPages - 5))
            const pageNum = start + i
            if (pageNum >= totalPages) return null
            return (
              <Button
                key={pageNum}
                variant={pageNum === safePage ? "default" : "outline"}
                size="sm"
                onClick={() => setPage(pageNum)}
                className="h-7 min-w-7 px-2 text-xs"
              >
                {pageNum + 1}
              </Button>
            )
          })}
          <Button
            variant="outline"
            size="sm"
            disabled={safePage >= totalPages - 1}
            onClick={() => setPage(safePage + 1)}
            className="h-7 w-7 p-0"
          >
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="sr-only">Next</span>
          </Button>
          <Button
            variant="outline"
            size="sm"
            disabled={safePage >= totalPages - 1}
            onClick={() => setPage(totalPages - 1)}
            className="h-7 w-7 p-0"
          >
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="sr-only">Last</span>
          </Button>
        </div>
      </div>
    </div>
  )
}
