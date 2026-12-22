# Business Requirement Document (BRD)

## Tujuan bisnis
Membangun ERP kontraktor terintegrasi untuk mengelola siklus komersial, tender, estimasi, kontrak, project control, pengadaan, gudang, pelaksanaan, subkontraktor, keuangan dan akuntansi dalam satu sumber data.

## Sasaran
- Menjaga traceability dari peluang hingga proyek selesai.
- Menghubungkan BOQ, Costing, Quotation, Contract, RAB dan RAP dengan revision lineage.
- Mengendalikan budget terhadap commitment, actual, accrual dan forecast.
- Menghubungkan transaksi ke stock ledger, AP/AR dan GL berdasarkan policy posting.
- Menyediakan laporan proyek dan keuangan yang bisa direkonsiliasi.
- Merekam aktor, waktu, aksi, dokumen dan revisi.

## Stakeholder
Owner/Director, Commercial/Estimator, PM, Site Engineer, QS, Procurement, Warehouse, Subcontract Admin, Finance, Accounting, Tax, QA/QC, HSE, Internal Audit, System Admin.

## Proses utama
Customer → Prospect → Opportunity → Qualification → Tender → BOQ Revision → Costing Revision → Quotation Revision → Negotiation → Won/Lost → Contract → Project Setup → RAB → RAP → Execution → Measurement → Billing/Collection → Closeout.

Prospect dapat menjadi Project langsung hanya untuk non-tender/direct award dengan alasan dan approval. Jalur ini tidak boleh melewati kontrol komersial wajib untuk tender.

## Requirement bisnis kritis
1. Dokumen memiliki state Draft, Submitted, In Review, Approved/Rejected, Issued/Posted/Closed sesuai jenis.
2. Approved revision immutable; revisi baru menyimpan parent revision dan alasan perubahan.
3. Dokumen turunan menyimpan ID dan revision sumber.
4. Perubahan scope/quantity/price pasca-kontrak melalui Variation/Change Order.
5. PR/PO memeriksa budget available dan commitment.
6. GRN memengaruhi stok setelah aturan inspeksi terpenuhi.
7. Vendor invoice dicocokkan dengan PO dan receipt sesuai tolerance.
8. Progress claim terhubung ke measurement/certification dan kontrak.
9. Pembayaran tidak melebihi saldo kecuali advance/overpayment yang disetujui.
10. Journal harus balance; debit = credit dalam functional currency.
11. Laporan membaca transaksi posted dan basis akrual/pengakuan pendapatan yang disetujui.

## KPI
Tender win rate; estimate-vs-award variance; BAC/PV/EV/AC/EAC; commitment/actual/accrual/ETC per WBS; material availability; stock variance; PO cycle time; on-time delivery; subcontract progress; AP/AR aging; DSO/DPO; project gross profit; cash flow; period close status.

## Asumsi dan batas
- Target pasar awal Indonesia; tax/PSAK policy wajib dikonfirmasi finance/tax advisor.
- Multi-company dan multi-project disiapkan secara desain, model lisensi belum diputuskan.
- Mandoran bukan satu-satunya sumber aturan bisnis.
- Kebijakan revenue recognition berbeda antar kontrak dan entitas.

## Acceptance
Direksi dapat menelusuri angka laporan ke dokumen sumber, jurnal, stock movement atau billing; selisih angka punya rekonsiliasi dan penjelasan.
