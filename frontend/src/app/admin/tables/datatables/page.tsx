"use client"

import { useState, useMemo } from "react"
import { ChevronUp, ChevronDown, ChevronLeft, ChevronRight, Search } from "lucide-react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { cn } from "@/lib/utils"

const sampleData = [
  { id: 1, name: "Alice Johnson", email: "alice@example.com", role: "Admin", department: "Engineering", status: "Active" as const, joinDate: "2024-01-15" },
  { id: 2, name: "Bob Smith", email: "bob@example.com", role: "Editor", department: "Marketing", status: "Active" as const, joinDate: "2024-02-20" },
  { id: 3, name: "Carol White", email: "carol@example.com", role: "Viewer", department: "Design", status: "Inactive" as const, joinDate: "2024-03-10" },
  { id: 4, name: "David Brown", email: "david@example.com", role: "Editor", department: "Engineering", status: "Active" as const, joinDate: "2024-04-05" },
  { id: 5, name: "Eve Davis", email: "eve@example.com", role: "Admin", department: "HR", status: "Active" as const, joinDate: "2024-05-12" },
  { id: 6, name: "Frank Miller", email: "frank@example.com", role: "Viewer", department: "Marketing", status: "Inactive" as const, joinDate: "2024-06-18" },
  { id: 7, name: "Grace Lee", email: "grace@example.com", role: "Editor", department: "Design", status: "Active" as const, joinDate: "2024-07-22" },
  { id: 8, name: "Henry Wilson", email: "henry@example.com", role: "Viewer", department: "Engineering", status: "Inactive" as const, joinDate: "2024-08-30" },
  { id: 9, name: "Ivy Chen", email: "ivy@example.com", role: "Admin", department: "Finance", status: "Active" as const, joinDate: "2024-09-14" },
  { id: 10, name: "Jack Taylor", email: "jack@example.com", role: "Editor", department: "Marketing", status: "Active" as const, joinDate: "2024-10-01" },
  { id: 11, name: "Karen Martinez", email: "karen@example.com", role: "Viewer", department: "HR", status: "Active" as const, joinDate: "2024-10-25" },
  { id: 12, name: "Leo Anderson", email: "leo@example.com", role: "Admin", department: "Engineering", status: "Active" as const, joinDate: "2024-11-08" },
  { id: 13, name: "Mia Thomas", email: "mia@example.com", role: "Editor", department: "Design", status: "Inactive" as const, joinDate: "2024-11-20" },
  { id: 14, name: "Noah Jackson", email: "noah@example.com", role: "Viewer", department: "Finance", status: "Active" as const, joinDate: "2024-12-05" },
  { id: 15, name: "Olivia Harris", email: "olivia@example.com", role: "Admin", department: "Marketing", status: "Active" as const, joinDate: "2025-01-10" },
  { id: 16, name: "Paul Garcia", email: "paul@example.com", role: "Editor", department: "Engineering", status: "Inactive" as const, joinDate: "2025-01-28" },
  { id: 17, name: "Quinn Robinson", email: "quinn@example.com", role: "Viewer", department: "HR", status: "Active" as const, joinDate: "2025-02-15" },
  { id: 18, name: "Rachel Clark", email: "rachel@example.com", role: "Admin", department: "Design", status: "Active" as const, joinDate: "2025-03-01" },
  { id: 19, name: "Sam Lewis", email: "sam@example.com", role: "Editor", department: "Marketing", status: "Active" as const, joinDate: "2025-03-18" },
  { id: 20, name: "Tina Walker", email: "tina@example.com", role: "Viewer", department: "Finance", status: "Inactive" as const, joinDate: "2025-04-02" },
]

type SortKey = "name" | "email" | "role" | "department" | "status" | "joinDate"
type SortDir = "asc" | "desc"
type Density = "compact" | "normal" | "comfortable"

function SortIcon({ column, sortKey, sortDir }: { column: SortKey; sortKey: SortKey | null; sortDir: SortDir }) {
  if (sortKey !== column) return <ChevronUp className="size-3.5 text-muted-foreground/40" />
  return sortDir === "asc"
    ? <ChevronUp className="size-3.5 text-primary" />
    : <ChevronDown className="size-3.5 text-primary" />
}

const statusVariant = {
  Active: "default" as const,
  Inactive: "secondary" as const,
}

const densityRows = {
  compact: "h-8 text-xs",
  normal: "h-10 text-sm",
  comfortable: "h-12 text-sm",
}

export default function DataTables() {
  const [search, setSearch] = useState("")
  const [sortKey, setSortKey] = useState<SortKey>("name")
  const [sortDir, setSortDir] = useState<SortDir>("asc")
  const [page, setPage] = useState(0)
  const [selected, setSelected] = useState<Set<number>>(new Set())
  const [density, setDensity] = useState<Density>("normal")
  const perPage = 5

  const filtered = useMemo(() => {
    let data = sampleData
    if (search.trim()) {
      const q = search.toLowerCase()
      data = data.filter(
        (r) =>
          r.name.toLowerCase().includes(q) ||
          r.email.toLowerCase().includes(q) ||
          r.role.toLowerCase().includes(q) ||
          r.department.toLowerCase().includes(q) ||
          r.status.toLowerCase().includes(q) ||
          r.joinDate.includes(q)
      )
    }
    data.sort((a, b) => {
      const av = a[sortKey]
      const bv = b[sortKey]
      const cmp = av < bv ? -1 : av > bv ? 1 : 0
      return sortDir === "asc" ? cmp : -cmp
    })
    return data
  }, [search, sortKey, sortDir])

  const totalPages = Math.ceil(filtered.length / perPage)
  const paged = filtered.slice(page * perPage, (page + 1) * perPage)

  function toggleSort(key: SortKey) {
    if (sortKey === key) {
      setSortDir(sortDir === "asc" ? "desc" : "asc")
    } else {
      setSortKey(key)
      setSortDir("asc")
    }
  }

  function toggleAll() {
    if (selected.size === paged.length) {
      setSelected(new Set())
    } else {
      setSelected(new Set(paged.map((r) => r.id)))
    }
  }

  function toggleOne(id: number) {
    const next = new Set(selected)
    if (next.has(id)) next.delete(id)
    else next.add(id)
    setSelected(next)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">DataTables</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Advanced table with search, sorting, pagination, and selection.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Users</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="flex flex-wrap items-center gap-3 p-4 border-b">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search all columns..."
                className="pl-8"
                value={search}
                onChange={(e) => { setSearch(e.target.value); setPage(0) }}
              />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground">Density:</span>
              <Select value={density} onValueChange={(v) => setDensity(v as Density)}>
                <SelectTrigger className="h-7 w-[120px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="compact">Compact</SelectItem>
                  <SelectItem value="normal">Normal</SelectItem>
                  <SelectItem value="comfortable">Comfortable</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-10">
                  <Checkbox
                    checked={paged.length > 0 && selected.size === paged.length}
                    onCheckedChange={toggleAll}
                  />
                </TableHead>
                <TableHead className="cursor-pointer select-none" onClick={() => toggleSort("name")}>
                  <div className="flex items-center gap-1">
                    Name <SortIcon column="name" sortKey={sortKey} sortDir={sortDir} />
                  </div>
                </TableHead>
                <TableHead className="cursor-pointer select-none" onClick={() => toggleSort("email")}>
                  <div className="flex items-center gap-1">
                    Email <SortIcon column="email" sortKey={sortKey} sortDir={sortDir} />
                  </div>
                </TableHead>
                <TableHead className="cursor-pointer select-none" onClick={() => toggleSort("role")}>
                  <div className="flex items-center gap-1">
                    Role <SortIcon column="role" sortKey={sortKey} sortDir={sortDir} />
                  </div>
                </TableHead>
                <TableHead className="cursor-pointer select-none" onClick={() => toggleSort("department")}>
                  <div className="flex items-center gap-1">
                    Department <SortIcon column="department" sortKey={sortKey} sortDir={sortDir} />
                  </div>
                </TableHead>
                <TableHead className="cursor-pointer select-none" onClick={() => toggleSort("status")}>
                  <div className="flex items-center gap-1">
                    Status <SortIcon column="status" sortKey={sortKey} sortDir={sortDir} />
                  </div>
                </TableHead>
                <TableHead className="cursor-pointer select-none" onClick={() => toggleSort("joinDate")}>
                  <div className="flex items-center gap-1">
                    Join Date <SortIcon column="joinDate" sortKey={sortKey} sortDir={sortDir} />
                  </div>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paged.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center text-muted-foreground py-8">
                    No results found.
                  </TableCell>
                </TableRow>
              ) : (
                paged.map((row) => (
                  <TableRow
                    key={row.id}
                    className={cn(densityRows[density], selected.has(row.id) && "bg-muted")}
                  >
                    <TableCell>
                      <Checkbox
                        checked={selected.has(row.id)}
                        onCheckedChange={() => toggleOne(row.id)}
                      />
                    </TableCell>
                    <TableCell className="font-medium">{row.name}</TableCell>
                    <TableCell>{row.email}</TableCell>
                    <TableCell>{row.role}</TableCell>
                    <TableCell>{row.department}</TableCell>
                    <TableCell>
                      <Badge variant={statusVariant[row.status]}>{row.status}</Badge>
                    </TableCell>
                    <TableCell>{row.joinDate}</TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>

          <div className="flex items-center justify-between border-t px-4 py-3">
            <p className="text-xs text-muted-foreground">
              {selected.size} of {filtered.length} row(s) selected.
            </p>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="xs"
                disabled={page === 0}
                onClick={() => setPage(page - 1)}
              >
                <ChevronLeft className="size-4" />
              </Button>
              {Array.from({ length: totalPages }, (_, i) => (
                <Button
                  key={i}
                  variant={page === i ? "default" : "outline"}
                  size="xs"
                  onClick={() => setPage(i)}
                  className="min-w-7"
                >
                  {i + 1}
                </Button>
              ))}
              <Button
                variant="outline"
                size="xs"
                disabled={page >= totalPages - 1}
                onClick={() => setPage(page + 1)}
              >
                <ChevronRight className="size-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
