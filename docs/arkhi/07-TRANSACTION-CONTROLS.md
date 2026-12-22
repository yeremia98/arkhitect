# Transaction Controls: Construction, Inventory & Double-entry Accounting

## BOQ / Costing / Quotation revision lineage
- BOQ: scope dan quantity tender.
- Costing: internal cost dari BOQ revision tertentu.
- Quotation: price offered customer dari costing revision tertentu.
- Revision menyimpan revision_no, parent_revision_id, source revision ID, status, alasan, actor dan approval.
- Costing revision mereferensikan BOQ revision; quotation mereferensikan Costing + BOQ revisions.
- Approved/issued revision tidak diubah; perubahan dibuat sebagai revision baru dengan compare.
- Contract menyimpan quotation revision yang diterima.
- Post-award scope change memakai Change Order.

## Commercial workflow
```mermaid
flowchart TD
 C[Customer] --> P[Prospect]
 P --> O[Opportunity]
 O --> Q[Qualification]
 Q --> T[Tender]
 T --> B[BOQ Rev 00..n]
 B --> E[Costing Rev 00..n]
 E --> QT[Quotation Rev 00..n]
 QT --> N[Negotiation / Revised Offer]
 N --> D{Customer decision}
 D -->|Won| CT[Contract]
 D -->|Lost| L[Lost reason + close]
 CT --> CO[Change Order if scope changes]
 CT --> PJ[Project Setup]
 PJ --> RAB[RAB baseline]
 RAB --> RAP[RAP execution budget]
 RAP --> EX[Project Execution]
```

## Procurement and inventory flow
```mermaid
flowchart TD
 DEM[Project demand / RAP] --> PR[Purchase Request]
 PR --> A[Approval & budget check]
 A --> RFQ[RFQ / vendor comparison]
 RFQ --> PO[Purchase Order]
 PO --> GR[Goods Receipt]
 GR --> QC{Inspection}
 QC -->|Accepted| IN[Stock ledger receipt]
 QC -->|Rejected / partial| NCR[Discrepancy / return]
 IN --> AP[Vendor invoice]
 AP --> M{3-way match PO/GRN/Invoice}
 M -->|Pass| POST[AP posting + GL]
 M -->|Exception| HOLD[Hold + approval]
 POST --> PAY[Payment + allocation]
 PAY --> BANK[Bank reconciliation]
```

Aturan:
- PR tidak mengubah stok atau GL.
- PO approved membuat commitment, bukan actual expense/stock receipt.
- GRN accepted meningkatkan stok atau direct expense sesuai ownership/item policy.
- Issue mengurangi stock dan membebankan project cost dengan valuation method yang dipilih.
- Warehouse transfer membuat dua movement berpasangan; kuantitas perusahaan terjaga.
- Stock adjustment memerlukan reason, evidence, approval.
- Lock/concurrency atau optimistic version mencegah overspend/negative stock.
- Idempotency mencegah duplicate posting.

## AP/AR and GL
- Vendor bill di-match dengan PO dan accepted GRN.
- Tolerance matrix per company/vendor/category; exception memerlukan approval.
- AR progress bill mengacu measurement dan payment schedule.
- Advance dan retention punya subledger terpisah.
- Partial allocation didukung; over-allocation ditolak.
- Setiap posting membuat journal header + balanced lines dalam transaksi DB yang sama.
- Posted journal immutable; correction lewat reversal journal.
- Manual journal wajib period, permission, support doc, balance dan approval.

## Illustrative posting map
| Event | Debit | Credit |
|---|---|---|
| Accepted stock receipt, invoice belum diterima | Inventory | GR/IR clearing |
| Vendor invoice matched | GR/IR clearing; input tax jika recoverable | AP |
| Material issue to project | Project WIP / Direct Material Cost | Inventory |
| Customer progress invoice | AR | Contract Asset/Revenue + output tax as applicable |
| Customer receipt | Bank | AR |
| Supplier payment | AP | Bank |
| Customer advance | Bank | Customer Advance Liability |
| Depreciation | Depreciation Expense | Accumulated Depreciation |

Revenue recognition, contract assets/liabilities, tax and WIP perlu policy finance/tax yang disetujui.

## Project cost & report logic
Actual berasal dari posted cost ledger; commitment dari approved PO/subcontract; accrual dari received/unbilled/earned-not-invoiced; ETC adalah estimate to complete terkendali. EAC = AC + ETC; variance at completion = BAC - EAC. Project P&L wajib menyebut basis (cash/accrual/management/statutory). TB debit=credit, GL opening+movement=closing, BS assets=liabilities+equity.

Budget-vs-actual menampilkan baseline, approved changes, commitment, actual, accrual, forecast, variance. Turnover harus menyatakan basis invoice vs recognized revenue dan tax-inclusive/exclusive.
