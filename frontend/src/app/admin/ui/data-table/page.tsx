"use client"

import DataTable, { type Column, type FilterConfig } from "@/components/ui/data-table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Plus, Pencil, Trash2, Eye } from "lucide-react"

interface User {
  id: number
  name: string
  email: string
  role: string
  status: "active" | "inactive"
  joined: string
  sales: number
}

const users: User[] = Array.from({ length: 50 }, (_, i) => ({
  id: i + 1,
  name: [
    "Maulidul Akbar", "Sarah Wijaya", "Budi Santoso", "Dewi Lestari",
    "Rizky Pratama", "Aisyah Putri", "Hendra Gunawan", "Rina Marlina",
    "Agus Setiawan", "Fitri Handayani", "Doni Permana", "Sari Indah",
    "Eko Prasetyo", "Tuti Rahmawati", "Adi Nugroho", "Mega Sari",
    "Irfan Hakim", "Lilis Susanti", "Yoga Pratama", "Nina Septiani",
    "Reza Pahlevi", "Wulan Dari", "Taufik Hidayat", "Vivi Amalia",
    "Rudi Hermawan", "Nurul Hidayah", "Dimas Ardiansyah", "Eva Marlina",
    "Fajar Siddiq", "Gita Permatasari", "Hadi Prayitno", "Indah Permata",
    "Joko Susilo", "Kartika Sari", "Lutfi Hakim", "Maya Anggraini",
    "Noval Ramadhan", "Oktavia Dewi", "Prayoga Adi", "Ratna Sari",
  ][i % 40],
  email: `user${i + 1}@example.com`,
  role: ["Admin", "Manager", "Staff", "Supervisor", "Direktur"][i % 5],
  status: i % 3 === 0 ? "inactive" : "active",
  joined: new Date(2024, 0, 1 + i * 7).toLocaleDateString("id-ID", { year: "numeric", month: "short", day: "numeric" }),
  sales: Math.floor(Math.random() * 1000000) + 50000,
}))

const columns: Column<User>[] = [
  {
    key: "name",
    header: "Nama",
    sortable: true,
  },
  {
    key: "email",
    header: "Email",
    sortable: true,
    hideable: true,
  },
  {
    key: "role",
    header: "Role",
    sortable: true,
    render: (row) => (
      <Badge variant={row.role === "Direktur" ? "default" : row.role === "Manager" ? "secondary" : "outline"}>
        {row.role}
      </Badge>
    ),
  },
  {
    key: "status",
    header: "Status",
    sortable: true,
    render: (row) => (
      <div className="flex items-center gap-1.5">
        <span className={`h-2 w-2 rounded-full ${row.status === "active" ? "bg-emerald-500" : "bg-red-400"}`} />
        <span className="text-xs font-medium">{row.status === "active" ? "Active" : "Inactive"}</span>
      </div>
    ),
  },
  {
    key: "joined",
    header: "Bergabung",
    sortable: true,
  },
  {
    key: "sales",
    header: "Penjualan",
    sortable: true,
    align: "right",
    render: (row) => <span className="font-medium tabular-nums">{row.sales.toLocaleString("id-ID")}</span>,
  },
  {
    key: "actions",
    header: "",
    align: "right",
    width: "80px",
    render: () => (
      <div className="flex items-center justify-end gap-1">
        <Button variant="outline" size="icon-xs" className="h-7 w-7 border-sky-200 text-sky-600 hover:bg-sky-50 hover:text-sky-700 dark:border-sky-800/50 dark:text-sky-400 dark:hover:bg-sky-950/30" title="Lihat">
          <Eye className="h-3.5 w-3.5" />
        </Button>
        <Button variant="outline" size="icon-xs" className="h-7 w-7 border-amber-200 text-amber-600 hover:bg-amber-50 hover:text-amber-700 dark:border-amber-800/50 dark:text-amber-400 dark:hover:bg-amber-950/30" title="Edit">
          <Pencil className="h-3.5 w-3.5" />
        </Button>
        <Button variant="outline" size="icon-xs" className="h-7 w-7 border-red-200 text-red-500 hover:bg-red-50 hover:text-red-600 dark:border-red-800/50 dark:text-red-400 dark:hover:bg-red-950/30 dark:hover:text-red-400" title="Hapus">
          <Trash2 className="h-3.5 w-3.5" />
        </Button>
      </div>
    ),
  },
]

const filtersConfig: FilterConfig[] = [
  { key: "role", label: "Role", type: "select", options: [
    { label: "Admin", value: "Admin" },
    { label: "Manager", value: "Manager" },
    { label: "Staff", value: "Staff" },
    { label: "Supervisor", value: "Supervisor" },
    { label: "Direktur", value: "Direktur" },
  ]},
  { key: "status", label: "Status", type: "select", options: [
    { label: "Active", value: "active" },
    { label: "Inactive", value: "inactive" },
  ]},
  { key: "sales", label: "Penjualan Min", type: "number", placeholder: "Minimal penjualan..." },
]

export default function DataTableDemoPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Data Table</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Tabel dengan pencarian, sorting, pagination, export Excel/CSV/PDF, dan select row.
        </p>
      </div>
      <DataTable
        columns={columns}
        data={users}
        searchKeys={["name", "email", "role"]}
        filters={filtersConfig}
        selectable
        exportFilename="data-user"
        title="Data User"
        toolbarExtra={
          <Button size="sm" className="h-8 gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm">
            <Plus className="h-3.5 w-3.5" />
            Tambah User
          </Button>
        }
      />
    </div>
  )
}
