# Executive Baseline & Repository Audit

Tanggal baseline: 22 Desember 2026  
Repository: `yeremia98/arkhitect`  
Branch audit: `development`

## 1. Kondisi repo yang diamati

Branch `development` tersedia. Snapshot yang diperiksa berada pada commit awal `73a38f7b88de4911c4354426317e9c4ce516ed32`.

Stack aktual:
- Backend: NestJS 11, TypeScript, Prisma 7, PostgreSQL adapter, Redis cache, BullMQ, Socket.IO, Swagger, JWT + Passport.
- Frontend: Next.js 16 App Router, React 19, Tailwind CSS 4, TanStack Query, Zustand, React Hook Form, Zod, Recharts.
- Prisma memakai folder schema modular di `backend/prisma/schemas`.

Domain yang terlihat di backend: Users, Roles, Customers, Project Categories, Projects. Schema awal juga memuat Prospect, Lead Source, Prospect Status History, Audit Log. Belum ditemukan implementasi modul BoQ, Costing, Quotation, Contract, RAB/RAP, procurement, inventory ledger, AP/AR, GL dan project accounting pada daftar modul yang diperiksa.

Frontend masih membawa banyak halaman/menu admin generik. Dashboard yang diperiksa berisi contoh ecommerce (revenue, orders, customers), sehingga harus diganti dengan KPI konstruksi yang bersumber dari API nyata sebelum dianggap operasional.

## 2. Temuan risiko awal

| ID | Temuan dari pembacaan kode | Dampak | Prioritas |
|---|---|---|---|
| SEC-01 | JWT strategy memakai fallback secret `secretKey` | Token dapat diverifikasi dengan secret default saat konfigurasi salah | P0 |
| SEC-02 | Login memakai `user.findUnique` tanpa filter eksplisit `deleted_at` | User soft-deleted berpotensi mencoba autentikasi | P0 |
| SEC-03 | Audit snapshot create/update dapat menyalin `password_hash`/PIN hash | Kredensial turunan tersalin ke audit table | P0 |
| SEC-04 | Audit insert setelah query utama, bukan satu transaksi atomik | Data dapat tersimpan tanpa audit jika insert audit gagal | P0 |
| SEC-05 | Soft-delete filter hanya terlihat pada findMany/findFirst | findUnique/aggregate/count perlu konsistensi eksplisit | P1 |
| SEC-06 | Global role guard tanpa metadata role mengizinkan request | Otorisasi granular harus diterapkan per endpoint | P1 |
| SEC-07 | Middleware frontend hanya memeriksa keberadaan cookie | Bukan kontrol otorisasi utama; API wajib verifikasi token | P1 |
| ARCH-01 | ProjectsModule tidak terlihat pada AppModule yang diperiksa | Route project mungkin belum terdaftar saat runtime | P1 |
| UX-01 | Dashboard masih memakai data contoh ecommerce | Risiko salah interpretasi angka bisnis | P1 |

**Batas audit:** static review pada file yang dibaca, bukan penetration test, dependency audit penuh, build atau runtime verification.

## 3. Prinsip arsitektur target
- Modular monolith terlebih dahulu, bounded context jelas, deployment awal tetap satu backend.
- Domain service menjadi pemilik aturan transaksi.
- Posting pembelian, penerimaan, stok, AP, pembayaran, jurnal dan laporan memakai orkestrasi transaksi yang konsisten.
- PostgreSQL dengan FK, unique/check constraint dan indeks.
- Dokumen sumber, approval, posting dan pembatalan memiliki state transition eksplisit.
- Outbox pattern untuk push notification dan integrasi asynchronous.
- Desain dapat mendukung kontrol ISO/IEC 27001; tidak berarti sistem tersertifikasi.

## 4. Referensi dan batas
- Mandoran ZIP: pola label/form/list yang diekstrak, bukan spesifikasi aturan akuntansi lengkap.
- Spreadsheet awal: baseline rancangan data yang perlu diperluas.
- Screenshot Odoo/TailAdmin: referensi list, form, activity dan shell.
- Skill GitHub: checklist dan prinsip diadaptasi; tidak mengklaim menjalankan seluruh toolchain eksternal.

## 5. Definition of done modul
BRD/PRD; state machine; schema + migration; domain service; posting map; permission/audit; unit/integration/API/negative tests; UI states; reconciliation report; release notes dan runbook.
