"use client"

import { useState } from "react"
import { Plus, GripVertical, CheckCircle2, Circle, Calendar, Clock, User, FileText, Paperclip, X, Upload, File, FileIcon } from "lucide-react"
import {
  DndContext,
  DragOverlay,
  closestCorners,
  useSensor,
  useSensors,
  PointerSensor,
  type DragStartEvent,
  type DragEndEvent,
} from "@dnd-kit/core"
import {
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

interface ChecklistItem {
  text: string
  done: boolean
}

interface Task {
  id: string
  title: string
  description: string
  priority: "High" | "Medium" | "Low"
  assignee: string
  initials: string
  label: string
  dueDate: string
  dueStatus: "overdue" | "soon" | "normal" | "done"
  checklist: ChecklistItem[]
  documents?: { name: string; size: number; type: string }[]
}

interface Column {
  title: string
  tasks: Task[]
}

const labelConfig: Record<string, { color: string; bg: string; dot: string; label: string }> = {
  merah: {
    color: "text-red-600 dark:text-red-400",
    bg: "bg-red-500/10 border-red-500/30 text-red-600 dark:text-red-400",
    dot: "bg-red-500",
    label: "Bug / Urgent",
  },
  kuning: {
    color: "text-yellow-600 dark:text-yellow-400",
    bg: "bg-yellow-500/10 border-yellow-500/30 text-yellow-600 dark:text-yellow-400",
    dot: "bg-yellow-500",
    label: "Refactor / Optimization",
  },
  biru: {
    color: "text-blue-600 dark:text-blue-400",
    bg: "bg-blue-500/10 border-blue-500/30 text-blue-600 dark:text-blue-400",
    dot: "bg-blue-500",
    label: "Fitur Baru / Enhancement",
  },
  hijau: {
    color: "text-emerald-600 dark:text-emerald-400",
    bg: "bg-emerald-500/10 border-emerald-500/30 text-emerald-600 dark:text-emerald-400",
    dot: "bg-emerald-500",
    label: "Dokumentasi / Setup",
  },
  ungu: {
    color: "text-purple-600 dark:text-purple-400",
    bg: "bg-purple-500/10 border-purple-500/30 text-purple-600 dark:text-purple-400",
    dot: "bg-purple-500",
    label: "UI/UX & Styling",
  },
}

const initialColumns: Column[] = [
  {
    title: "Backlog",
    tasks: [
      {
        id: "bl-01", title: "Integrasi Payment Gateway Midtrans",
        description: "## Latar Belakang\nSebagai **Finance Manager**, saya ingin **pelanggan bisa membayar invoice secara online melalui Midtrans**, sehingga **proses rekonsiliasi pembayaran otomatis tanpa input manual**.\n\n## Spesifikasi Teknis\n- Backend: Laravel 11 + Midtrans Core API v2\n- Frontend: Next.js 15 + Server Actions\n- Webhook endpoint untuk callback payment status\n- Handling snap popup & redirection flow",
        priority: "High", assignee: "Budi", initials: "BU", label: "biru",
        dueDate: "-", dueStatus: "normal",
        checklist: [
          { text: "Setup Midtrans merchant account & dapatkan server_key / client_key", done: false },
          { text: "Buat PaymentController dengan method createTransaction()", done: false },
          { text: "Implementasi webhook /api/payments/midtrans-callback", done: false },
          { text: "Handle 3 status: settlement, pending, expire", done: false },
          { text: "Buat halaman Payment Gate dengan Snap popup", done: false },
          { text: "Unit test: simulasi request ke Midtrans sandbox", done: false },
        ],
      },
      {
        id: "bl-02", title: "Modul Timesheet & Lembur Karyawan",
        description: "## Latar Belakang\nSebagai **HR Manager**, saya ingin **setiap karyawan bisa mengisi timesheet harian dan mengajukan lembur**, sehingga **perhitungan gaji bulanan bisa akurat berdasarkan jam kerja riil**.\n\n## Spesifikasi Teknis\n- Database: tabel timesheets, overtime_requests, overtime_approvals\n- CRUD dengan filtering by user, project, date range\n- Approval workflow: Staff → Dept Head → HR\n- Export to Excel via Laravel Excel",
        priority: "Medium", assignee: "Siti", initials: "SI", label: "biru",
        dueDate: "-", dueStatus: "normal",
        checklist: [
          { text: "Migration & Model: Timesheet, OvertimeRequest, OvertimeApproval", done: false },
          { text: "API endpoint: CRUD timesheet + filter date range", done: false },
          { text: "Halaman frontend: form entry timesheet kalender-style", done: false },
          { text: "Workflow approval lembur (3 level approval)", done: false },
          { text: "Export timesheet bulanan ke .xlsx", done: false },
        ],
      },
      {
        id: "bl-03", title: "Dark Mode Toggle di Seluruh Dashboard",
        description: "## Latar Belakang\nSebagai **User**, saya ingin **dashboard memiliki dark mode yang konsisten di semua halaman**, sehingga **mata saya tidak cepat lelah saat bekerja di malam hari**.\n\n## Checklist Implementasi\n- ThemeProvider context dengan state light/dark\n- Persist preferensi user ke localStorage\n- Terapkan dark: variant di semua komponen\n- Tambahkan toggle switch di sidebar atau header\n- QA scan 20+ halaman untuk broken styling",
        priority: "Low", assignee: "Rina", initials: "RI", label: "ungu",
        dueDate: "-", dueStatus: "soon",
        checklist: [
          { text: "Buat ThemeProvider context dengan state light/dark", done: false },
          { text: "Persist preferensi user ke localStorage", done: false },
          { text: "Terapkan dark: variant di semua komponen", done: false },
          { text: "Tambahkan toggle switch di sidebar atau header", done: false },
          { text: "QA: scan 20+ halaman untuk broken styling di dark mode", done: false },
        ],
      },
    ],
  },
  {
    title: "Ready to Do",
    tasks: [
      {
        id: "rd-01", title: "Filter Multi-Kriteria di Halaman Equipment",
        description: "## User Story\nSebagai **Warehouse Staff**, saya ingin **mencari equipment berdasarkan kombinasi filter (kategori, status, lokasi, rentang harga)**, sehingga **saya bisa menemukan unit yang tersedia dengan cepat tanpa scroll manual 100+ baris**.\n\n## Spesifikasi Teknis\n- Backend: Server-side filtering via query params, Laravel scopeFilter()\n- Frontend: URL-search-params based (sharable filter URL)\n- Teknologi: Next.js App Router + Shadcn Combobox multi-select",
        priority: "Medium", assignee: "Budi", initials: "BU", label: "biru",
        dueDate: "30 Jun 2026", dueStatus: "soon",
        checklist: [
          { text: "Buat scope filter di Equipment Model (category, status, location, price range)", done: false },
          { text: "REST endpoint GET /api/equipment terima query params", done: false },
          { text: "Komponen EquipmentFilter dengan Combobox multi & RangeSlider", done: false },
          { text: "Sinkronisasi filter ke URL search params", done: false },
          { text: "Unit test: kombinasi filter mengembalikan data tepat", done: false },
        ],
      },
      {
        id: "rd-02", title: "Fix Memory Leak WebSocket di Halaman GPS Tracking",
        description: "## User Story\nSebagai **Admin Operasional**, saya ingin **halaman tracking equipment tidak semakin berat setelah 30 menit terbuka**, sehingga **browser saya tidak crash saat memantau 50+ unit alat berat**.\n\n## Root Cause\nWebSocket listener tidak di-cleanup saat komponen unmount, akumulasi marker Leaflet.js tidak dihapus.",
        priority: "High", assignee: "Rina", initials: "RI", label: "kuning",
        dueDate: "27 Jun 2026", dueStatus: "soon",
        checklist: [
          { text: "Identifikasi semua useEffect dengan WebSocket — pastikan return cleanup function", done: false },
          { text: "Ganti Leaflet L.map dengan React wrapper react-leaflet (auto cleanup)", done: false },
          { text: "Implementasi pagination marker (max 20 marker visible, load more on pan)", done: false },
          { text: "Profiling: ukur memory usage before/after dengan Chrome DevTools", done: false },
          { text: "Regression test: buka halaman 1 jam, memory tetap stabil <150MB", done: false },
        ],
      },
      {
        id: "rd-03", title: "Validasi NIK Unik di Form Karyawan",
        description: "## User Story\nSebagai **HR Staff**, saya ingin **saat mengisi NIK, sistem langsung mengecek apakah NIK sudah terdaftar**, sehingga **saya tidak bisa menyimpan data karyawan dengan NIK ganda**.\n\n## Bug\nSaat ini error muncul di backend (HTTP 500), tidak ada feedback di frontend.",
        priority: "High", assignee: "Siti", initials: "SI", label: "merah",
        dueDate: "26 Jun 2026", dueStatus: "overdue",
        checklist: [
          { text: "Tambahkan unique validation rule di StoreEmployeeRequest & UpdateEmployeeRequest", done: false },
          { text: "Buat endpoint GET /api/employees/check-nik?nik=xxxxx", done: false },
          { text: "Frontend: debounced input + Axios call ke check endpoint", done: false },
          { text: "Tampilkan pesan NIK sudah terdaftar secara real-time", done: false },
          { text: "Test: coba input NIK yang sudah ada, pastikan form block submit", done: false },
        ],
      },
    ],
  },
  {
    title: "In Progress",
    tasks: [
      {
        id: "ip-01", title: "API CRUD Equipment dengan Pagination & Filter",
        description: "## User Story\nSebagai **System Integrator**, saya ingin **API endpoint untuk data equipment yang lengkap dengan filter dan pagination**, sehingga **mobile app dan third-party bisa mengakses data inventory secara real-time**.\n\n## Spesifikasi Teknis\n- Laravel 11 API Resource + Spatie Query Builder\n- Response format: JSON:API spec\n- Endpoint: GET|POST|PUT|DELETE /api/v1/equipment",
        priority: "High", assignee: "Budi", initials: "BU", label: "biru",
        dueDate: "27 Jun 2026", dueStatus: "soon",
        checklist: [
          { text: "Buat EquipmentResource dan EquipmentCollection", done: true },
          { text: "Implementasi Spatie\\QueryBuilder untuk allowed filters", done: true },
          { text: "GET /api/v1/equipment — list with pagination", done: true },
          { text: "POST /api/v1/equipment — validasi + store", done: false },
          { text: "PUT /api/v1/equipment/{id} — validasi + update", done: false },
          { text: "DELETE /api/v1/equipment/{id} — soft delete", done: false },
          { text: "Tulis Feature test untuk setiap method", done: false },
        ],
      },
      {
        id: "ip-02", title: "Dashboard Chart Revenue per Project",
        description: "## User Story\nSebagai **Direktur**, saya ingin **melihat grafik pendapatan per proyek dalam bentuk bar chart yang bisa diklik drill-down**, sehingga **saya bisa mengetahui proyek mana yang paling menguntungkan tanpa harus export Excel**.\n\n## Spesifikasi Teknis\n- Frontend: Recharts (BarChart + ResponsiveContainer)\n- Data: agregasi dari tabel invoices group by project_id\n- Fitur: tooltip, drill-down, date range picker, dark mode support",
        priority: "Medium", assignee: "Rina", initials: "RI", label: "biru",
        dueDate: "28 Jun 2026", dueStatus: "soon",
        checklist: [
          { text: "Query agregasi SELECT project_id, SUM(amount) FROM invoices GROUP BY project_id", done: true },
          { text: "Setup Recharts BarChart + axes dasar", done: true },
          { text: "Tambahkan custom tooltip (nama project, total revenue, % dari total)", done: false },
          { text: "Implementasi drill-down modal saat bar diklik", done: false },
          { text: "Integrasi dengan DateRangePicker", done: false },
          { text: "Dark mode: pastikan axis, grid, tooltip sesuai tema", done: false },
        ],
      },
      {
        id: "ip-03", title: "Refactor Eloquent Queries — Eliminasi N+1 Problem",
        description: "## User Story\nSebagai **Finance Staff**, saya ingin **halaman daftar invoice terbuka dalam waktu <2 detik**, sehingga **saya tidak perlu menunggu loading lama setiap kali mengaksesnya**.\n\n## Identifikasi Masalah\n- Halaman /invoices saat ini loading ~6–8 detik\n- Debugbar menunjukkan 204 queries untuk 50 invoice\n- Penyebab: Invoice::all() tanpa eager loading, loop $invoice->items->sum()",
        priority: "High", assignee: "Siti", initials: "SI", label: "kuning",
        dueDate: "26 Jun 2026", dueStatus: "overdue",
        checklist: [
          { text: "Audit semua query di InvoiceController@index dengan Debugbar", done: true },
          { text: "Implementasi eager loading: Invoice::with(['items', 'customer', 'project'])", done: false },
          { text: "Ganti sum() di loop dengan withSum('items', 'amount')", done: false },
          { text: "Tambahkan database index di invoices.project_id, invoices.customer_id", done: false },
          { text: "Test: load halaman dengan 200 invoice, pastikan <10 query total", done: false },
        ],
      },
    ],
  },
  {
    title: "Code Review & QA",
    tasks: [
      {
        id: "cr-01", title: "Upload Foto Galeri Equipment (Multi-file)",
        description: "## User Story\nSebagai **Warehouse Staff**, saya ingin **mengupload beberapa foto equipment sekaligus saat menambah unit baru**, sehingga **calon penyewa bisa melihat kondisi fisik alat dari berbagai sudut**.\n\n## Spesifikasi Teknis\n- Filepond / Dropzone.js untuk upload multi-file (drag & drop)\n- Image resize + WebP conversion via Intervention Image\n- Max 10 file, masing-masing max 5MB\n- Preview thumbnail + drag reorder",
        priority: "Medium", assignee: "Budi", initials: "BU", label: "biru",
        dueDate: "Selesai", dueStatus: "done",
        checklist: [
          { text: "Migration equipment_images (id, equipment_id, path, order, is_primary)", done: true },
          { text: "Upload controller dengan validasi file", done: true },
          { text: "Frontend komponen ImageGalleryUploader dengan Dropzone", done: true },
          { text: "Preview thumbnail + tombol hapus per gambar", done: true },
          { text: "Simpan is_primary untuk gambar utama", done: true },
          { text: "Cek security upload (extension spoofing, mime type validation)", done: false },
        ],
      },
      {
        id: "cr-02", title: "Responsive Tables untuk Mobile <768px",
        description: "## User Story\nSebagai **Field Supervisor**, saya ingin **membuka dashboard dari HP/tablet dan tetap bisa melihat kolom tabel tanpa ada yang terpotong**, sehingga **saya bisa cek data equipment di lapangan tanpa harus buka laptop**.\n\n## Solution\n- Implementasi overflow-x-auto + min-width per kolom\n- Kolom penting (nama, status, harga) tetap visible; kolom secondary masuk detail expandable row",
        priority: "Low", assignee: "Rina", initials: "RI", label: "ungu",
        dueDate: "Selesai", dueStatus: "done",
        checklist: [
          { text: "Wrapping setiap table dengan div overflow-x-auto", done: true },
          { text: "Set min-width pada kolom aksi (edit/delete) agar tetap terakhir", done: true },
          { text: "Alternatif: card-style layout untuk mobile (<640px)", done: true },
          { text: "Test: 5 halaman tabel berbeda di viewport 375px (Galaxy S20)", done: true },
          { text: "QA: All tables pass — no horizontal cutoff", done: true },
        ],
      },
      {
        id: "cr-03", title: "Notifikasi Reset Password Tidak Muncul",
        description: "## User Story\nSebagai **User**, saya ingin **setelah berhasil reset password, saya mendapat feedback visual bahwa proses berhasil**, sehingga **saya yakin password baru saya sudah tersimpan**.\n\n## Root Cause\nToast dipanggil sebelum redirect, tapi fungsi toast mengirim state sebelum komponen navigasi.\n\n## Fix\nPanggil toast di middleware redirect menggunakan session()->flash('success'), baca di halaman login.",
        priority: "High", assignee: "Siti", initials: "SI", label: "merah",
        dueDate: "Selesai", dueStatus: "done",
        checklist: [
          { text: "Pindahkan logic toast ke flashed session, bukan client-side state", done: true },
          { text: "Tampilkan alert di halaman login jika ada session success", done: true },
          { text: "Test: flow reset → submit → redirect login → lihat alert hijau", done: true },
          { text: "QA: Confirmed alert muncul di 3 browser (Chrome, Firefox, Edge)", done: true },
        ],
      },
    ],
  },
  {
    title: "Ready to Deploy",
    tasks: [
      {
        id: "dep-01", title: "Update Laravel 11.10 → 11.15 & Dependencies",
        description: "## Latar Belakang\nSebagai **DevOps**, saya ingin **seluruh dependency selalu diupdate ke versi patch terbaru**, sehingga **tidak ada celah keamanan dari CVE yang sudah di-patch di versi baru**.\n\n## Checklist\n- composer update — tidak ada conflict\n- php artisan test — seluruh test lulus\n- Panduan rollback jika ada issue",
        priority: "Medium", assignee: "Budi", initials: "BU", label: "hijau",
        dueDate: "27 Jun 2026", dueStatus: "soon",
        checklist: [
          { text: "composer update — tidak ada conflict", done: true },
          { text: "php artisan test — seluruh 1,234 test lulus", done: true },
          { text: "Panduan rollback jika ada issue: git revert deploy-commit", done: true },
          { text: "Approval DevOps: menunggu jadwal deploy downtime", done: false },
        ],
      },
      {
        id: "dep-02", title: "Onboarding Guide untuk User Baru",
        description: "## User Story\nSebagai **User Baru**, saya ingin **saat pertama login, saya dipandu langkah demi langkah mengisi profil dan preferensi**, sehingga **saya bisa langsung produktif tanpa bingung menu apa yang harus diklik**.",
        priority: "Medium", assignee: "Rina", initials: "RI", label: "ungu",
        dueDate: "Siap deploy", dueStatus: "normal",
        checklist: [
          { text: "Komponen OnboardingWizard dengan 3 step: Profil → Role → Preferensi", done: true },
          { text: "Progress bar + skip button", done: true },
          { text: "State persist di localStorage, selesai → tandai user.onboarding_complete = true", done: true },
          { text: "Test: login baru → lihat wizard → selesaikan → dashboard", done: true },
        ],
      },
      {
        id: "dep-03", title: "Rekonsiliasi Pajak — Fix Pembulatan Float",
        description: "## User Story\nSebagai **Finance Manager**, saya ingin **total invoice dan total PPN selalu cocok dengan perhitungan manual**, sehingga **laporan pajak bulanan tidak ada selisih walaupun Rp1**.\n\n## Fix\nGunakan bcmul() dan bcadd() untuk perhitungan desimal, bukan float.",
        priority: "High", assignee: "Siti", initials: "SI", label: "kuning",
        dueDate: "Siap deploy", dueStatus: "normal",
        checklist: [
          { text: "Ganti semua $amount * 0.11 dengan bcmul($amount, '0.11', 2)", done: true },
          { text: "Cast all money fields ke decimal:15,2 di migration", done: true },
          { text: "Test: buat invoice dengan 100 item @ Rp11.111 → total harus pas Rp1.222.210", done: true },
          { text: "QA Finance: Verified — zero selisih", done: true },
        ],
      },
    ],
  },
  {
    title: "Done",
    tasks: [
      {
        id: "dn-01", title: "Setup CI/CD GitHub Actions",
        description: "## Latar Belakang\nSebagai **DevOps**, saya ingin **setiap push ke branch develop otomatis menjalankan test dan deploy ke server staging**, sehingga **developer bisa langsung melihat hasil kode mereka tanpa manual upload**.\n\n## Pipeline\nPush → GitHub Actions → compose install → php artisan test → Deploy via SSH ke staging",
        priority: "High", assignee: "Budi", initials: "BU", label: "hijau",
        dueDate: "20 Jun 2026", dueStatus: "done",
        checklist: [
          { text: ".github/workflows/deploy-staging.yml — pipeline config", done: true },
          { text: "Job: test — jalankan 1,200+ test suite", done: true },
          { text: "Job: deploy — rsync ke /var/www/staging", done: true },
          { text: "Notifikasi Discord jika pipeline gagal", done: true },
        ],
      },
      {
        id: "dn-02", title: "Modul Equipment — CRUD Master Data",
        description: "## User Story\nSebagai **Warehouse Admin**, saya ingin **mengelola data alat berat (tambah, edit, hapus, lihat) melalui antarmuka web**, sehingga **saya tidak perlu mengelola via spreadsheet manual**.",
        priority: "High", assignee: "Siti", initials: "SI", label: "biru",
        dueDate: "15 Jun 2026", dueStatus: "done",
        checklist: [
          { text: "Migration & Model Equipment dengan 25 field", done: true },
          { text: "Halaman index dengan DataTable (search, sort, pagination)", done: true },
          { text: "Form create/edit dengan validasi client + server", done: true },
          { text: "Delete dengan soft delete + restore", done: true },
          { text: "Audit trail: log setiap perubahan equipment", done: true },
        ],
      },
      {
        id: "dn-03", title: "Landing Page Company Profile — V1",
        description: "## User Story\nSebagai **Marketing**, saya ingin **website company profile yang modern, cepat, dan mobile-first**, sehingga **calon klien bisa melihat portofolio dan kontak kami dengan mudah**.",
        priority: "Medium", assignee: "Rina", initials: "RI", label: "ungu",
        dueDate: "10 Jun 2026", dueStatus: "done",
        checklist: [
          { text: "Hero section + animasi fade-in", done: true },
          { text: "Halaman Tentang Kami dengan timeline perusahaan", done: true },
          { text: "Halaman portofolio proyek dengan filter kategori", done: true },
          { text: "Kontak form + Google Maps embed", done: true },
          { text: "SEO: meta tags, sitemap.xml, structured data JSON-LD", done: true },
        ],
      },
    ],
  },
]

function findTaskColumn(columns: Column[], taskId: string) {
  for (const col of columns) {
    if (col.tasks.some(t => t.id === taskId)) return col
  }
  return null
}

function ChecklistProgress({ items }: { items: ChecklistItem[] }) {
  const done = items.filter(i => i.done).length
  const total = items.length
  const pct = total > 0 ? Math.round((done / total) * 100) : 0
  return (
    <div className="flex items-center gap-2 text-xs text-muted-foreground">
      <div className="flex-1 h-1.5 rounded-full bg-muted overflow-hidden">
        <div className={cn("h-full rounded-full transition-all", pct === 100 ? "bg-emerald-500" : "bg-primary")} style={{ width: `${pct}%` }} />
      </div>
      <span className="tabular-nums shrink-0">{done}/{total}</span>
    </div>
  )
}

function DueBadge({ date, status }: { date: string; status: string }) {
  if (status === "done") return null
  const isOverdue = status === "overdue"
  return (
    <div className={cn("flex items-center gap-1 text-[10px] font-medium", isOverdue ? "text-red-500" : "text-muted-foreground")}>
      {isOverdue ? <Clock className="size-3" /> : <Calendar className="size-3" />}
      <span>{isOverdue ? "Overdue" : date}</span>
    </div>
  )
}

function KanbanCard({
  task,
  onClick,
}: {
  task: Task
  onClick: () => void
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: task.id,
  })

  const label = labelConfig[task.label]
  const done = task.checklist.filter(i => i.done).length
  const total = task.checklist.length

  return (
    <div
      ref={setNodeRef}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
      }}
      {...attributes}
      {...listeners}
      onClick={onClick}
      className={cn(
        "rounded-lg border bg-card text-card-foreground shadow-sm cursor-grab active:cursor-grabbing",
        isDragging ? "z-50 opacity-40 ring-2 ring-primary" : "transition-shadow hover:shadow-md"
      )}
    >
      <CardContent className="p-3 space-y-2.5">
        <div className="flex items-start gap-2">
          <span className="mt-0.5 shrink-0 text-muted-foreground/30">
            <GripVertical className="size-3.5" />
          </span>
          <div className="flex-1 min-w-0 space-y-1.5">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className={cn("inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[9px] font-semibold border", label.bg)}>
                <span className={cn("size-1.5 rounded-full", label.dot)} />
                {label.label}
              </span>
              {task.dueStatus === "overdue" && (
                <span className="inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[9px] font-semibold bg-red-500/10 text-red-600 border border-red-500/30 dark:text-red-400">
                  <Clock className="size-2.5" /> Overdue
                </span>
              )}
            </div>
            <p className="text-sm font-medium leading-snug">{task.title}</p>
            <ChecklistProgress items={task.checklist} />
            <div className="flex items-center justify-between pt-0.5">
              <div className="flex items-center gap-1.5">
                <DueBadge date={task.dueDate} status={task.dueStatus} />
                {task.documents && task.documents.length > 0 && (
                  <span className="flex items-center gap-1 text-[10px] text-muted-foreground/50">
                    <Paperclip className="size-2.5" />
                    {task.documents.length}
                  </span>
                )}
              </div>
              <Avatar size="sm" className="size-5">
                <AvatarFallback className="text-[8px] font-medium">{task.initials}</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </div>
      </CardContent>
    </div>
  )
}

export default function KanbanPage() {
  const [columns, setColumns] = useState(initialColumns)
  const [activeTask, setActiveTask] = useState<Task | null>(null)
  const [detailTask, setDetailTask] = useState<Task | null>(null)
  const [detailCol, setDetailCol] = useState<string | null>(null)
  const [addOpen, setAddOpen] = useState(false)
  const [formTitle, setFormTitle] = useState("")
  const [formDesc, setFormDesc] = useState("")
  const [formLabel, setFormLabel] = useState("biru")
  const [formPriority, setFormPriority] = useState<"High" | "Medium" | "Low">("Medium")
  const [formAssignee, setFormAssignee] = useState("")
  const [formColumn, setFormColumn] = useState("Backlog")
  const [formChecklist, setFormChecklist] = useState<string[]>([])
  const [formDocuments, setFormDocuments] = useState<File[]>([])

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
  )

  const handleDragStart = (event: DragStartEvent) => {
    const id = String(event.active.id)
    for (const col of columns) {
      const found = col.tasks.find(t => t.id === id)
      if (found) { setActiveTask(found); return }
    }
  }

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event
    setActiveTask(null)
    if (!over) return

    const activeId = String(active.id)
    const overId = String(over.id)
    const fromCol = findTaskColumn(columns, activeId)
    const toCol = findTaskColumn(columns, overId)

    if (!fromCol || !toCol) return
    if (fromCol.title === toCol.title && activeId === overId) return

    setColumns(prev => {
      const src = prev.find(c => c.title === fromCol.title)
      const dst = prev.find(c => c.title === toCol.title)
      const task = src?.tasks.find(t => t.id === activeId)
      if (!src || !dst || !task) return prev

      const next = prev.map(c => ({
        ...c,
        tasks: c.title === fromCol.title
          ? c.tasks.filter(t => t.id !== activeId)
          : [...c.tasks],
      }))

      const targetCol = next.find(c => c.title === toCol.title)
      if (targetCol) targetCol.tasks.push(task)
      return next
    })
  }

  const toggleChecklist = (taskId: string, idx: number) => {
    setColumns(prev => prev.map(col => ({
      ...col,
      tasks: col.tasks.map(t => {
        if (t.id !== taskId) return t
        const next = [...t.checklist]
        next[idx] = { ...next[idx], done: !next[idx].done }
        return { ...t, checklist: next }
      }),
    })))
    if (detailTask?.id === taskId) {
      setDetailTask(prev => {
        if (!prev) return prev
        const next = [...prev.checklist]
        next[idx] = { ...next[idx], done: !next[idx].done }
        return { ...prev, checklist: next }
      })
    }
  }

  const openDetail = (task: Task) => {
    for (const col of columns) {
      if (col.tasks.some(t => t.id === task.id)) {
        setDetailCol(col.title)
        break
      }
    }
    setDetailTask(task)
  }

  const handleAddTask = () => {
    if (!formTitle.trim()) return
    const id = `task-${Date.now()}`
    const initials = formAssignee.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2) || "NA"
    const task: Task = {
      id,
      title: formTitle.trim(),
      description: formDesc.trim() || "## Deskripsi\nBelum ada deskripsi.",
      priority: formPriority,
      assignee: formAssignee.trim() || "Unassigned",
      initials,
      label: formLabel,
      dueDate: "-",
      dueStatus: "normal",
      checklist: formChecklist.filter(c => c.trim()).map(c => ({ text: c.trim(), done: false })),
      documents: formDocuments.map(f => ({ name: f.name, size: f.size, type: f.type })),
    }
    setColumns(prev => prev.map(c =>
      c.title === formColumn ? { ...c, tasks: [...c.tasks, task] } : c
    ))
    setFormTitle("")
    setFormDesc("")
    setFormLabel("biru")
    setFormPriority("Medium")
    setFormAssignee("")
    setFormColumn("Backlog")
    setFormChecklist([])
    setFormDocuments([])
    setAddOpen(false)
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Kanban Board</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Sistem ERP Konstruksi & Heavy Equipment Rental — Sprint 12
          </p>
        </div>
        <Button onClick={() => setAddOpen(true)}>
          <Plus className="mr-1.5" /> Add Task
        </Button>
      </div>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div className="flex gap-3 overflow-x-auto pb-4 min-h-[600px]">
          {columns.map((column) => (
            <div key={column.title} className="min-w-[280px] w-[280px] flex flex-col">
              <div className="flex items-center justify-between mb-2.5 px-0.5">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-semibold text-foreground">{column.title}</h3>
                  <span className="flex size-5 items-center justify-center rounded-md bg-muted text-[11px] font-medium text-muted-foreground tabular-nums">
                    {column.tasks.length}
                  </span>
                </div>
                <button
                  onClick={() => { setFormColumn(column.title); setAddOpen(true) }}
                  className="flex size-5 items-center justify-center rounded-md text-muted-foreground/40 hover:text-foreground hover:bg-muted transition-colors"
                  title={`Add task to ${column.title}`}
                >
                  <Plus className="size-3.5" />
                </button>
              </div>
              <SortableContext items={column.tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
                <div className="flex-1 space-y-2.5 min-h-[100px]">
                  {column.tasks.map((task) => (
                    <KanbanCard
                      key={task.id}
                      task={task}
                      onClick={() => openDetail(task)}
                    />
                  ))}
                  {column.tasks.length === 0 && (
                    <div className="flex items-center justify-center h-24 rounded-lg border-2 border-dashed border-muted-foreground/20 text-xs text-muted-foreground/40">
                      Drop tasks here
                    </div>
                  )}
                </div>
              </SortableContext>
            </div>
          ))}
        </div>

        <DragOverlay>
          {activeTask && (
            <div className="rounded-lg border bg-card text-card-foreground shadow-2xl ring-2 ring-primary/30 rotate-2">
              <CardContent className="p-3 space-y-2">
                <div className="flex items-start gap-2">
                  <GripVertical className="mt-0.5 size-3.5 shrink-0 text-muted-foreground/30" />
                  <p className="text-sm font-medium">{activeTask.title}</p>
                </div>
                <ChecklistProgress items={activeTask.checklist} />
              </CardContent>
            </div>
          )}
        </DragOverlay>
      </DndContext>

      <Dialog open={addOpen} onOpenChange={setAddOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader className="border-b border-border pb-3 mb-1">
            <div className="flex items-center gap-2.5">
              <span className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Plus className="size-4" />
              </span>
              <div>
                <DialogTitle className="text-base">Buat Tugas Baru</DialogTitle>
                <p className="text-xs text-muted-foreground mt-0.5">Tambahkan tugas ke papan Kanban</p>
              </div>
            </div>
          </DialogHeader>

          <div className="space-y-4 pr-1 max-h-[60vh] overflow-y-auto">
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Judul Tugas</Label>
                <span className="text-[10px] text-muted-foreground/50">wajib</span>
              </div>
              <Input
                value={formTitle}
                onChange={(e) => setFormTitle(e.target.value)}
                placeholder="cth: Integrasi Payment Gateway Midtrans"
                className="h-9"
                autoFocus
              />
            </div>

            <div className="space-y-1">
              <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Label</Label>
              <div className="flex flex-wrap gap-1.5">
                {Object.entries(labelConfig).map(([key, cfg]) => (
                  <button
                    key={key}
                    onClick={() => setFormLabel(key)}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium border transition-all",
                      formLabel === key
                        ? cfg.bg + " ring-1 ring-offset-1 ring-offset-background"
                        : "border-muted-foreground/20 text-muted-foreground/60 hover:border-muted-foreground/40 hover:text-foreground"
                    )}
                  >
                    <span className={cn("size-2 rounded-full", cfg.dot)} />
                    {cfg.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Prioritas</Label>
                <div className="flex gap-1.5">
                  {(["High", "Medium", "Low"] as const).map((p) => (
                    <button
                      key={p}
                      onClick={() => setFormPriority(p)}
                      className={cn(
                        "flex-1 rounded-lg px-2.5 py-1.5 text-xs font-medium border transition-all text-center",
                        formPriority === p
                          ? p === "High"
                            ? "border-red-500/40 bg-red-500/10 text-red-600 dark:text-red-400 ring-1 ring-red-500/20"
                            : p === "Medium"
                            ? "border-amber-500/40 bg-amber-500/10 text-amber-600 dark:text-amber-400 ring-1 ring-amber-500/20"
                            : "border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 ring-1 ring-emerald-500/20"
                          : "border-muted-foreground/20 text-muted-foreground/60 hover:border-muted-foreground/40 hover:text-foreground"
                      )}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
              <div className="space-y-1">
                <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Kolom</Label>
                <Select value={formColumn} onValueChange={(v) => v && setFormColumn(v)}>
                  <SelectTrigger className="h-9">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {columns.map((c) => (
                      <SelectItem key={c.title} value={c.title}>{c.title}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Assignee</Label>
                <Input
                  value={formAssignee}
                  onChange={(e) => setFormAssignee(e.target.value)}
                  placeholder="Nama orang"
                  className="h-9"
                />
              </div>
              <div className="space-y-1">
                <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Inisial</Label>
                <div className="flex h-9 items-center gap-2 rounded-lg border border-input bg-muted/30 px-3 text-sm text-muted-foreground">
                  <User className="size-3.5" />
                  {formAssignee ? formAssignee.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2) : "—"}
                </div>
              </div>
            </div>

            <div className="space-y-1">
              <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Deskripsi</Label>
              <textarea
                value={formDesc}
                onChange={(e) => setFormDesc(e.target.value)}
                placeholder="## User Story&#10;Sebagai ..."
                className="flex min-h-[72px] w-full rounded-lg border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring resize-none"
              />
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Checklist</Label>
                <span className="text-[10px] text-muted-foreground/50">{formChecklist.filter(c => c.trim()).length} item</span>
              </div>
              <div className="space-y-1">
                {formChecklist.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <Circle className="size-3 shrink-0 text-muted-foreground/30" />
                    <input
                      value={item}
                      onChange={(e) => {
                        const next = [...formChecklist]
                        next[idx] = e.target.value
                        setFormChecklist(next)
                      }}
                      placeholder={`Item ${idx + 1}`}
                      className="flex-1 h-8 rounded-md border border-input bg-background px-2.5 text-xs placeholder:text-muted-foreground/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    />
                    <button
                      onClick={() => setFormChecklist(formChecklist.filter((_, i) => i !== idx))}
                      className="shrink-0 text-muted-foreground/30 hover:text-red-500 transition-colors"
                    >
                      <svg className="size-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
                    </button>
                  </div>
                ))}
                <button
                  onClick={() => setFormChecklist([...formChecklist, ""])}
                  className="flex items-center gap-2 text-xs text-muted-foreground/50 hover:text-foreground transition-colors py-1"
                >
                  <Plus className="size-3" />
                  Tambah item
                </button>
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Lampiran</Label>
                <span className="text-[10px] text-muted-foreground/50">{formDocuments.length} file</span>
              </div>
              <div
                onDragOver={(e) => { e.preventDefault(); e.currentTarget.classList.add('border-primary/50', 'bg-primary/5') }}
                onDragLeave={(e) => { e.currentTarget.classList.remove('border-primary/50', 'bg-primary/5') }}
                onDrop={(e) => {
                  e.preventDefault()
                  e.currentTarget.classList.remove('border-primary/50', 'bg-primary/5')
                  const files = Array.from(e.dataTransfer.files)
                  setFormDocuments(prev => [...prev, ...files])
                }}
                className="relative flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-muted-foreground/20 px-4 py-6 transition-colors hover:border-muted-foreground/40"
              >
                <div className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Upload className="size-4" />
                </div>
                <p className="text-xs text-muted-foreground">
                  <label className="cursor-pointer text-primary hover:underline">
                    Klik untuk browse
                    <input
                      type="file"
                      multiple
                      className="hidden"
                      onChange={(e) => {
                        const files = Array.from(e.target.files || [])
                        setFormDocuments(prev => [...prev, ...files])
                        e.target.value = ""
                      }}
                    />
                  </label>
                  {" "}atau drop file di sini
                </p>
                <p className="text-[10px] text-muted-foreground/40">PDF, DOC, XLS, Gambar — max 10MB per file</p>
              </div>
              {formDocuments.length > 0 && (
                <div className="space-y-1.5">
                  {formDocuments.map((file, idx) => {
                    const ext = file.name.split('.').pop()?.toUpperCase() || "FILE"
                    const size = file.size < 1024 * 1024
                      ? `${(file.size / 1024).toFixed(0)} KB`
                      : `${(file.size / (1024 * 1024)).toFixed(1)} MB`
                    return (
                      <div key={idx} className="group flex items-center gap-2.5 rounded-lg border border-border bg-muted/20 px-3 py-2">
                        <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-primary/10 text-[10px] font-bold text-primary">
                          {ext}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-medium truncate">{file.name}</p>
                          <p className="text-[10px] text-muted-foreground/60">{size}</p>
                        </div>
                        <button
                          onClick={() => setFormDocuments(formDocuments.filter((_, i) => i !== idx))}
                          className="flex size-6 shrink-0 items-center justify-center rounded-md text-muted-foreground/30 opacity-0 group-hover:opacity-100 hover:text-red-500 transition-all"
                        >
                          <X className="size-3.5" />
                        </button>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          </div>

          <DialogFooter className="border-t border-border pt-4 mt-2">
            <Button variant="outline" onClick={() => setAddOpen(false)} className="h-9">
              Batal
            </Button>
            <Button onClick={handleAddTask} disabled={!formTitle.trim()} className="h-9 gap-1.5">
              <Plus className="size-3.5" />
              Buat Tugas
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={!!detailTask} onOpenChange={(o) => { if (!o) setDetailTask(null) }}>
        <DialogContent className="max-w-2xl max-h-[85vh] flex flex-col">
          {detailTask && (
            <>
              <DialogHeader className="flex-row items-start justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={cn("inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-semibold border", labelConfig[detailTask.label].bg)}>
                      <span className={cn("size-1.5 rounded-full", labelConfig[detailTask.label].dot)} />
                      {labelConfig[detailTask.label].label}
                    </span>
                    {detailTask.dueStatus === "overdue" && (
                      <span className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold bg-red-500/10 text-red-600 border border-red-500/30 dark:text-red-400">
                        <Clock className="size-2.5" /> Overdue
                      </span>
                    )}
                  </div>
                  <DialogTitle className="text-lg">{detailTask.title}</DialogTitle>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <User className="size-3" /> {detailTask.assignee}
                    </span>
                    <span className="flex items-center gap-1">
                      <FileText className="size-3" /> {detailCol}
                    </span>
                    {detailTask.dueDate !== "-" && (
                      <span className="flex items-center gap-1">
                        <Calendar className="size-3" /> {detailTask.dueDate}
                      </span>
                    )}
                  </div>
                </div>
              </DialogHeader>

              <div className="flex-1 overflow-y-auto space-y-5 pr-1">
                <div className="prose prose-sm dark:prose-invert max-w-none">
                  {detailTask.description.split('\n').map((line, i) => {
                    if (line.startsWith('## ')) return <h3 key={i} className="text-sm font-semibold mt-4 mb-1.5">{line.replace('## ', '')}</h3>
                    if (line.startsWith('**')) return <p key={i} className="text-sm"><strong>{line.replace(/\*\*/g, '')}</strong></p>
                    if (line.startsWith('- ')) return <li key={i} className="text-sm text-muted-foreground ml-4">{line.replace('- ', '')}</li>
                    if (!line.trim()) return null
                    return <p key={i} className="text-sm text-muted-foreground">{line}</p>
                  })}
                </div>

                <div>
                  <h4 className="text-sm font-semibold mb-2.5 flex items-center gap-2">
                    <CheckCircle2 className="size-4 text-emerald-500" />
                    Checklist
                    <span className="text-xs font-normal text-muted-foreground">
                      ({detailTask.checklist.filter(i => i.done).length}/{detailTask.checklist.length})
                    </span>
                  </h4>
                  <div className="space-y-1">
                    {detailTask.checklist.map((item, idx) => (
                      <div
                        key={idx}
                        onClick={() => toggleChecklist(detailTask.id, idx)}
                        className={cn(
                          "flex items-start gap-2.5 p-2 rounded-lg cursor-pointer transition-colors",
                          item.done ? "bg-muted/50" : "hover:bg-muted/30"
                        )}
                      >
                        {item.done ? (
                          <CheckCircle2 className="size-4 mt-0.5 shrink-0 text-emerald-500" />
                        ) : (
                          <Circle className="size-4 mt-0.5 shrink-0 text-muted-foreground/40" />
                        )}
                        <span className={cn("text-sm", item.done && "line-through text-muted-foreground/60")}>
                          {item.text}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {detailTask.documents && detailTask.documents.length > 0 && (
                  <div>
                    <h4 className="text-sm font-semibold mb-2.5 flex items-center gap-2">
                      <Paperclip className="size-4 text-muted-foreground" />
                      Lampiran
                      <span className="text-xs font-normal text-muted-foreground">({detailTask.documents.length})</span>
                    </h4>
                    <div className="grid grid-cols-2 gap-2">
                      {detailTask.documents.map((doc, idx) => {
                        const ext = doc.name.split('.').pop()?.toUpperCase() || "FILE"
                        const size = doc.size < 1024 * 1024
                          ? `${(doc.size / 1024).toFixed(0)} KB`
                          : `${(doc.size / (1024 * 1024)).toFixed(1)} MB`
                        return (
                          <div key={idx} className="flex items-center gap-2.5 rounded-lg border border-border bg-muted/20 p-2.5">
                            <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-[11px] font-bold text-primary">
                              {ext}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-medium truncate">{doc.name}</p>
                              <p className="text-[10px] text-muted-foreground/60">{size}</p>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
