"use client";

import { useState } from "react";
import {
  Search,
  BookOpen,
  CreditCard,
  Settings,
  AlertTriangle,
  Puzzle,
  Clock,
  Eye,
  ChevronRight,
  X,
  FileText,
  Lightbulb,
  Shield,
  Zap,
  Users,
  Mail,
  ExternalLink,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";

interface Article {
  id: number;
  title: string;
  category: string;
  categoryColor: string;
  readTime: string;
  views: number;
  content: string[];
  relatedArticles: string[];
}

const categories = [
  {
    id: 1,
    title: "Getting Started",
    description: "Panduan dasar untuk memulai menggunakan platform kami",
    icon: Lightbulb,
    articleCount: 12,
    color: "text-emerald-500",
    bgColor: "bg-emerald-500/10",
    hoverColor: "hover:bg-emerald-500/20",
  },
  {
    id: 2,
    title: "Account & Billing",
    description: "Kelola akun, langganan, dan pembayaran Anda",
    icon: CreditCard,
    articleCount: 8,
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
    hoverColor: "hover:bg-blue-500/20",
  },
  {
    id: 3,
    title: "Features & Guides",
    description: "Fitur lengkap dan panduan penggunaan fitur",
    icon: Settings,
    articleCount: 24,
    color: "text-purple-500",
    bgColor: "bg-purple-500/10",
    hoverColor: "hover:bg-purple-500/20",
  },
  {
    id: 4,
    title: "Troubleshooting",
    description: "Solusi untuk masalah umum yang sering terjadi",
    icon: AlertTriangle,
    articleCount: 16,
    color: "text-orange-500",
    bgColor: "bg-orange-500/10",
    hoverColor: "hover:bg-orange-500/20",
  },
  {
    id: 5,
    title: "Integrations",
    description: "Hubungkan dengan layanan dan tools lainnya",
    icon: Puzzle,
    articleCount: 10,
    color: "text-cyan-500",
    bgColor: "bg-cyan-500/10",
    hoverColor: "hover:bg-cyan-500/20",
  },
];

const popularArticles: Article[] = [
  {
    id: 1,
    title: "Cara Memulai dengan Dashboard Admin",
    category: "Getting Started",
    categoryColor: "bg-emerald-500",
    readTime: "5 min",
    views: 1250,
    content: [
      "Selamat datang di Dashboard Admin! Artikel ini akan membantu Anda memulai dengan platform kami.",
      "Langkah pertama yang perlu Anda lakukan adalah membuat akun admin. Kunjungi halaman registrasi dan isi data yang diperlukan termasuk nama lengkap, email aktif, dan password yang kuat.",
      "Setelah akun dibuat, Anda akan menerima email verifikasi. Klik link di dalam email untuk mengaktifkan akun Anda.",
      "Selanjutnya, Anda akan diarahkan ke halaman setup awal. Di sini Anda bisa mengkonfigurasi nama organisasi, upload logo, dan mengatur timezone.",
      "Dashboard utama akan menampilkan overview data penting seperti jumlah pengguna, aktivitas terkini, dan metrik performa. Anda bisa menyesuaikan widget yang ditampilkan melalui menu pengaturan.",
      "Pastikan untuk menjelajahi semua menu dan fitur yang tersedia. Jika mengalami kendala, jangan ragu untuk menghubungi tim support kami.",
    ],
    relatedArticles: [
      "Mengenal Interface Dashboard",
      "Cara Mengatur Profil Organisasi",
      "Tips Produktivitas untuk Admin",
    ],
  },
  {
    id: 2,
    title: "Mengelola Subscription dan Pembayaran",
    category: "Account & Billing",
    categoryColor: "bg-blue-500",
    readTime: "7 min",
    views: 980,
    content: [
      "Artikel ini menjelaskan cara mengelola langganan dan melakukan pembayaran di platform kami.",
      "Untuk mengakses halaman billing, masuk ke menu Settings > Billing & Subscription. Di sini Anda dapat melihat paket langganan saat ini, histori pembayaran, dan invoice.",
      "Kami menyediakan berbagai metode pembayaran termasuk kartu kredit/debit, transfer bank, dan e-wallet. Pilih metode yang paling nyaman untuk Anda.",
      "Untuk mengupgrade paket, klik tombol 'Upgrade Plan' dan pilih paket yang diinginkan. Pembayaran akan diproses secara otomatis dan akses fitur baru langsung aktif.",
      "Anda juga bisa mengatur auto-renewal agar langganan tidak terputus. Matikan fitur ini jika ingin berhenti berlangganan di akhir periode.",
      "Semua transaksi tercatat di halaman Invoice. Anda bisa mengunduh invoice dalam format PDF untuk keperluan akuntansi.",
    ],
    relatedArticles: [
      "Perbandingan Paket Langganan",
      "Cara Mendapatkan Refund",
      "Menambahkan Metode Pembayaran Baru",
    ],
  },
  {
    id: 3,
    title: "Panduan Lengkap Manajemen Pengguna",
    category: "Features & Guides",
    categoryColor: "bg-purple-500",
    readTime: "10 min",
    views: 2100,
    content: [
      "Manajemen pengguna adalah salah satu fitur paling penting di dashboard admin. Artikel ini akan membahas semua aspek pengelolaan pengguna.",
      "Untuk melihat daftar pengguna, navigasi ke menu Users > All Users. Anda akan melihat tabel dengan informasi nama, email, role, status, dan tanggal bergabung.",
      "Menambahkan pengguna baru bisa dilakukan dengan klik tombol 'Add User'. Isi form dengan data pengguna, tentukan role (Admin, Editor, Viewer), dan kirim undangan via email.",
      "Role-based access control memungkinkan Anda mengatur level akses untuk setiap pengguna. Admin memiliki akses penuh, Editor bisa mengedit konten, dan Viewer hanya bisa melihat.",
      "Fitur bulk actions memungkinkan Anda melakukan aksi terhadap多个 pengguna sekaligus seperti mengubah role, menonaktifkan akun, atau menghapus.",
      "Gunakan filter dan search untuk menemukan pengguna tertentu dengan cepat. Filter tersedia berdasarkan role, status, dan tanggal registrasi.",
    ],
    relatedArticles: [
      "Memahami Role dan Permissions",
      "Cara Menghapus Pengguna",
      "Mengundang Pengguna secara Bulk",
    ],
  },
  {
    id: 4,
    title: "Solusi Error Umum dan Cara Mengatasinya",
    category: "Troubleshooting",
    categoryColor: "bg-orange-500",
    readTime: "8 min",
    views: 3400,
    content: [
      "Artikel ini membahas error umum yang sering dihadapi pengguna beserta solusinya.",
      "Error 401 Unauthorized: Pastikan Anda sudah login dengan benar. Jika masih terjadi, coba clear cache browser dan login ulang. Periksa juga apakah token session sudah expired.",
      "Error 403 Forbidden: Anda tidak memiliki akses ke resource tersebut. Hubungi admin untuk mendapatkan permission yang diperlukan atau minta role yang sesuai.",
      "Error 404 Not Found: Halaman atau resource yang dicari tidak ada. Periksa URL yang dimasukkan atau gunakan fitur search untuk menemukan konten yang tepat.",
      "Error 500 Internal Server Error: Ini adalah error server. Tunggu beberapa menit dan coba lagi. Jika berlanjut, hubungi support tim dengan menyertakan timestamp dan screenshot.",
      "Masalah loading lambat: Bersihkan cache browser, periksa koneksi internet, atau coba gunakan browser lain. Jika masalah persisten, mungkin ada maintenance yang sedang berlangsung.",
    ],
    relatedArticles: [
      "Cara Clear Cache Browser",
      "Menghubungi Support Team",
      "Status Server dan Maintenance",
    ],
  },
  {
    id: 5,
    title: "Integrasi dengan Slack dan Notifikasi",
    category: "Integrations",
    categoryColor: "bg-cyan-500",
    readTime: "6 min",
    views: 750,
    content: [
      "Integrasi dengan Slack memungkinkan Anda menerima notifikasi real-time langsung di workspace Slack Anda.",
      "Langkah pertama, buka menu Integrations > Slack di dashboard admin. Klik 'Connect to Slack' dan Anda akan diarahkan ke halaman otorisasi Slack.",
      "Pilih workspace Slack yang ingin dihubungkan dan berikan izin yang diperlukan. Setelah otorisasi, koneksi akan aktif.",
      "Konfigurasi channel tujuan untuk setiap jenis notifikasi. Anda bisa mengirim notifikasi ke channel berbeda untuk events yang berbeda.",
      "Tersedia berbagai jenis notifikasi seperti new user signup, payment received, system alerts, dan custom events. Aktifkan sesuai kebutuhan Anda.",
      "Fitur scheduled digest juga tersedia untuk mengirim ringkasan harian atau mingguan ke Slack. Ini membantu mengurangi noise namun tetap menjaga informasi tetap terkini.",
    ],
    relatedArticles: [
      "Integrasi dengan Google Workspace",
      "Webhook Configuration",
      "Mengatur Notifikasi Email",
    ],
  },
  {
    id: 6,
    title: "Cara Backup dan Restore Data",
    category: "Features & Guides",
    categoryColor: "bg-purple-500",
    readTime: "6 min",
    views: 1800,
    content: [
      "Backup data sangat penting untuk menjaga keamanan informasi bisnis Anda. Artikel ini menjelaskan cara backup dan restore data di platform kami.",
      "Akses fitur backup melalui menu Settings > Data Management > Backup. Di sini Anda bisa membuat backup manual atau mengatur jadwal backup otomatis.",
      "Backup manual dilakukan dengan klik tombol 'Create Backup'. Proses akan dimulai dan Anda akan menerima notifikasi ketika backup selesai.",
      "Untuk backup otomatis, pilih frekuensi yang diinginkan (harian, mingguanan, bulanan). Sistem akan membuat backup sesuai jadwal tanpa perlu intervensi manual.",
      "Restore data bisa dilakukan dari halaman yang sama. Pilih backup yang ingin direstore, konfirmasi, dan proses akan dimulai. Data lama akan ditimpa dengan data dari backup.",
      "Semua backup disimpan di cloud storage yang aman dan terenkripsi. Anda bisa mengunduh backup lokal untuk penyimpanan off-site.",
    ],
    relatedArticles: [
      "Mengatur Auto Backup Schedule",
      "Cara Export Data ke CSV",
      "Manajemen Storage dan Quota",
    ],
  },
];

export default function HelpCenterPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const filteredArticles = popularArticles.filter(
    (article) =>
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleArticleClick = (article: Article) => {
    setSelectedArticle(article);
    setIsDialogOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight">Help Center</h1>
        <p className="text-muted-foreground">
          Knowledge base & dokumentasi
        </p>
      </div>

      <Card className="border-dashed">
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Cari artikel, panduan, atau topik..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-12"
            />
          </div>
        </CardContent>
      </Card>

      <div>
        <h2 className="text-lg font-semibold mb-4">Kategori</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <Card
                key={category.id}
                className={cn(
                  "group cursor-pointer transition-all duration-200 hover:shadow-md",
                  category.hoverColor
                )}
              >
                <CardContent className="p-5">
                  <div className="flex items-start gap-3">
                    <div
                      className={cn(
                        "p-2.5 rounded-lg transition-colors",
                        category.bgColor,
                        "group-hover:scale-110 transition-transform"
                      )}
                    >
                      <Icon className={cn("h-5 w-5", category.color)} />
                    </div>
                    <div className="space-y-1 flex-1">
                      <h3 className="font-semibold text-sm">{category.title}</h3>
                      <p className="text-xs text-muted-foreground line-clamp-2">
                        {category.description}
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">
                      {category.articleCount} artikel
                    </span>
                    <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:translate-x-1 transition-transform" />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Artikel Populer</h2>
          <span className="text-sm text-muted-foreground">
            {filteredArticles.length} artikel ditemukan
          </span>
        </div>
        <div className="space-y-3">
          {filteredArticles.map((article) => (
            <Card
              key={article.id}
              className="group cursor-pointer transition-all duration-200 hover:shadow-md hover:border-primary/50"
              onClick={() => handleArticleClick(article)}
            >
              <CardContent className="p-4 sm:p-5">
                <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
                  <div className="p-2 rounded-lg bg-muted shrink-0 group-hover:bg-primary/10 transition-colors">
                    <FileText className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium group-hover:text-primary transition-colors line-clamp-1">
                      {article.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-2 mt-1.5">
                      <Badge
                        variant="secondary"
                        className={cn(
                          "text-white text-[10px] px-1.5 py-0",
                          article.categoryColor
                        )}
                      >
                        {article.category}
                      </Badge>
                      <span className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        {article.readTime}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Eye className="h-3 w-3" />
                        {article.views.toLocaleString()} views
                      </span>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:translate-x-1 transition-transform shrink-0 hidden sm:block" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="p-3 rounded-xl bg-primary/10">
              <HelpCircle className="h-6 w-6 text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold">Butuh bantuan lebih lanjut?</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Tim support kami siap membantu Anda 24/7. Hubungi kami melalui live chat atau email.
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Mail className="h-4 w-4 mr-2" />
                Email Support
              </Button>
              <Button size="sm">
                <MessageSquare className="h-4 w-4 mr-2" />
                Live Chat
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[85vh]">
          <DialogHeader>
            <div className="flex items-center gap-2 mb-1">
              <Badge
                variant="secondary"
                className={cn(
                  "text-white text-[10px] px-1.5 py-0",
                  selectedArticle?.categoryColor
                )}
              >
                {selectedArticle?.category}
              </Badge>
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <Clock className="h-3 w-3" />
                {selectedArticle?.readTime} read
              </span>
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <Eye className="h-3 w-3" />
                {selectedArticle?.views.toLocaleString()} views
              </span>
            </div>
            <DialogTitle className="text-xl">
              {selectedArticle?.title}
            </DialogTitle>
          </DialogHeader>
          <ScrollArea className="max-h-[50vh] pr-4">
            <div className="space-y-4">
              {selectedArticle?.content.map((paragraph, index) => (
                <p key={index} className="text-sm leading-relaxed text-muted-foreground">
                  {paragraph}
                </p>
              ))}
            </div>
            {selectedArticle?.relatedArticles && (
              <div className="mt-6 pt-6 border-t">
                <h4 className="font-medium text-sm mb-3 flex items-center gap-2">
                  <ExternalLink className="h-4 w-4" />
                  Artikel Terkait
                </h4>
                <div className="space-y-2">
                  {selectedArticle.relatedArticles.map((related, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 text-sm text-primary hover:underline cursor-pointer"
                    >
                      <ChevronRight className="h-3 w-3" />
                      {related}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </ScrollArea>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function HelpCircle(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
      <path d="M12 17h.01" />
    </svg>
  );
}

function MessageSquare(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );
}
