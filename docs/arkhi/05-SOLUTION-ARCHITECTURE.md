# Solution Architecture

## Target architecture
Gunakan **modular monolith** dengan bounded context eksplisit, bukan microservices prematur.

```mermaid
flowchart LR
 U[Web / Mobile Browser] --> N[Next.js App Router]
 N -->|HTTPS JSON API| API[NestJS API]
 API --> IAM[Identity & Access]
 API --> CRM[CRM & Tender]
 API --> EST[BOQ / Costing / Quotation]
 API --> PROJ[Contract / Project Control]
 API --> OPS[Procurement / Inventory / Execution]
 API --> FIN[AP / AR / Cash / GL]
 API --> AUD[Audit & Governance]
 IAM --> DB[(PostgreSQL)]
 CRM --> DB
 EST --> DB
 PROJ --> DB
 OPS --> DB
 FIN --> DB
 AUD --> DB
 API --> REDIS[(Redis)]
 API --> Q[BullMQ Workers]
 Q --> OUT[Transactional Outbox]
 OUT --> PUSH[Web Push VAPID]
 API --> OBJ[(Private Object Storage)]
```

## Alignment dengan repo
- Pertahankan NestJS dan Next.js/React yang sudah ada.
- Pertahankan PostgreSQL + Prisma; perubahan DB perlu ADR.
- Redis/BullMQ untuk cache/jobs, bukan source of truth.
- Socket.IO untuk kolaborasi aktif; Web Push untuk browser offline.
- TailAdmin adalah baseline komponen, bukan IA produk.

## SPA behavior
Next.js App Router client-side navigation memberi pengalaman SPA tanpa reload penuh sambil menjaga layout persisten. Jangan memaksa satu giant client component.
- persistent admin layout dan route loading boundaries.
- Link/router navigation.
- TanStack Query untuk server state; invalidate sesuai event domain.
- Zustand untuk state UI lintas layar yang ephemeral.
- NestJS tetap pemilik validasi, izin dan business rules.
- route-level code split/suspense.

## Target structure
```text
backend/src/
  platform/{identity,tenancy,authorization,numbering,attachments,notifications,audit}
  domains/
    crm/{customers,prospects,opportunities}
    tender/{tenders,boq}
    estimating/{costing,quotations}
    contracts/{contracts,change-orders}
    project-control/{projects,wbs,schedules,budgets,rab,rap,progress}
    procurement/{purchase-requests,rfq,purchase-orders,receipts}
    inventory/{items,warehouses,stock-ledger,counts}
    subcontract/{packages,work-orders,measurements,certificates}
    execution/{daily-reports,quality,hse,equipment}
    finance/{ap,ar,cash-bank,tax,fixed-assets}
    accounting/{coa,journals,posting,period-close,reports}
  shared/{database,events,validation,errors,observability}
frontend/src/
  app/(auth)/...
  app/(erp)/...
  features/{crm,tender,estimating,contracts,project-control,procurement,inventory,subcontract,execution,finance,accounting}
  components/{shell,forms,data-grid,document,activity,feedback}
  lib/{api,auth,i18n,permissions,formatters}
```
Current repo lebih flat di `modules/`; migrasi struktur dilakukan bertahap.

## API and transactions
- API versioned under `/api/v1`.
- DTO transport only; domain service owns invariants.
- Explicit commands: submit, approve, reject, issue, post, reverse, close.
- Idempotency key untuk retryable commands.
- Transactional outbox untuk event setelah commit.
- Jangan menyamarkan remote side effect sebagai transaksi DB lokal.

## Database conventions
PostgreSQL; BigInt IDs dengan serialisasi konsisten; business code opaque; money Decimal; UTC instants dan date-only untuk tanggal bisnis; FK restrictive untuk history posted; cascade hanya untuk owned draft children.
