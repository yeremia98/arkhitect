"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, MoreHorizontal, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

const sampleData = Array.from({ length: 48 }, (_, i) => ({
  id: i + 1,
  name: `User ${i + 1}`,
  email: `user${i + 1}@example.com`,
  role: i % 3 === 0 ? "Admin" : i % 3 === 1 ? "Editor" : "Viewer",
  status: i % 4 === 0 ? "Active" : i % 4 === 1 ? "Pending" : i % 4 === 2 ? "Inactive" : "Suspended",
}))

export default function PaginationPage() {
  const [page, setPage] = useState(1)
  const [perPage, setPerPage] = useState(8)
  const totalPages = Math.ceil(sampleData.length / perPage)
  const paginated = sampleData.slice((page - 1) * perPage, page * perPage)

  const getPageNumbers = () => {
    const pages: (number | "ellipsis")[] = []
    for (let i = 1; i <= totalPages; i++) {
      if (i === 1 || i === totalPages || (i >= page - 1 && i <= page + 1)) {
        pages.push(i)
      } else if (pages[pages.length - 1] !== "ellipsis") {
        pages.push("ellipsis")
      }
    }
    return pages
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Pagination</h1>
        <p className="text-sm text-muted-foreground mt-1">Pagination controls for navigating large datasets with multiple style variants and page size options.</p>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Paginated Table</CardTitle>
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search users..." className="h-8 w-48 pl-8 text-xs" />
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12 font-medium">#</TableHead>
                <TableHead className="font-medium">Name</TableHead>
                <TableHead className="font-medium">Email</TableHead>
                <TableHead className="font-medium">Role</TableHead>
                <TableHead className="font-medium">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginated.map((row) => (
                <TableRow key={row.id} className="hover:bg-muted/30">
                  <TableCell className="text-muted-foreground text-xs">{row.id}</TableCell>
                  <TableCell className="font-medium text-sm">{row.name}</TableCell>
                  <TableCell className="text-muted-foreground text-sm">{row.email}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="text-[10px] font-normal">{row.role}</Badge>
                  </TableCell>
                  <TableCell>
                    <span className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-medium ${
                      row.status === "Active" ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                      : row.status === "Pending" ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400"
                      : row.status === "Inactive" ? "bg-muted text-muted-foreground"
                      : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                    }`}>{row.status}</span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <div className="flex flex-col gap-3 border-t px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-muted-foreground">
              Showing <span className="font-medium text-foreground">{(page - 1) * perPage + 1}</span> to <span className="font-medium text-foreground">{Math.min(page * perPage, sampleData.length)}</span> of <span className="font-medium text-foreground">{sampleData.length}</span> results
            </p>
            <div className="flex items-center gap-1">
              <Button variant="outline" size="sm" disabled={page === 1} onClick={() => setPage(1)} className="cursor-pointer"><ChevronsLeft className="size-3.5" /></Button>
              <Button variant="outline" size="sm" disabled={page === 1} onClick={() => setPage((p) => p - 1)} className="cursor-pointer"><ChevronLeft className="size-3.5" /></Button>
              {getPageNumbers().map((p, idx) => (
                p === "ellipsis" ? <MoreHorizontal key={`e-${idx}`} className="size-4 text-muted-foreground" />
                : <Button key={p} variant={p === page ? "default" : "outline"} size="sm" onClick={() => setPage(p)} className="min-w-9 cursor-pointer">{p}</Button>
              ))}
              <Button variant="outline" size="sm" disabled={page === totalPages} onClick={() => setPage((p) => p + 1)} className="cursor-pointer"><ChevronRight className="size-3.5" /></Button>
              <Button variant="outline" size="sm" disabled={page === totalPages} onClick={() => setPage(totalPages)} className="cursor-pointer"><ChevronsRight className="size-3.5" /></Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Compact Pagination</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between rounded-lg border bg-muted/20 p-3">
            <Button variant="ghost" size="sm" disabled={page === 1} onClick={() => setPage((p) => Math.max(1, p - 1))} className="cursor-pointer">
              <ChevronLeft className="mr-1 size-4" /> Previous
            </Button>
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
              Page <Input type="number" value={page} onChange={(e) => setPage(Math.min(totalPages, Math.max(1, Number(e.target.value) || 1)))} className="h-7 w-14 text-center" /> of {totalPages}
            </div>
            <Button variant="ghost" size="sm" disabled={page === totalPages} onClick={() => setPage((p) => Math.min(totalPages, p + 1))} className="cursor-pointer">
              Next <ChevronRight className="ml-1 size-4" />
            </Button>
          </div>

          <div>
            <p className="mb-2 text-xs font-medium text-muted-foreground">Results per page</p>
            <div className="flex items-center gap-2">
              {[5, 8, 10, 20, 50].map((n) => (
                <Button key={n} variant={perPage === n ? "default" : "outline"} size="sm" onClick={() => { setPerPage(n); setPage(1) }} className="text-xs cursor-pointer">
                  {n}
                </Button>
              ))}
              <span className="ml-2 text-xs text-muted-foreground">per page</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Simple Pagination</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border bg-muted/20 p-4">
            <p className="text-sm text-muted-foreground">Page {page} of {totalPages}</p>
            <div className="flex gap-2">
              <Button size="sm" variant="outline" disabled={page === 1} onClick={() => setPage(1)} className="cursor-pointer">First</Button>
              <Button size="sm" variant="outline" disabled={page === 1} onClick={() => setPage((p) => p - 1)} className="cursor-pointer">Prev</Button>
              <Button size="sm" variant="outline" disabled={page === totalPages} onClick={() => setPage((p) => p + 1)} className="cursor-pointer">Next</Button>
              <Button size="sm" variant="outline" disabled={page === totalPages} onClick={() => setPage(totalPages)} className="cursor-pointer">Last</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
