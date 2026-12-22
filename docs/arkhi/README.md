# Arkhi ERP Kontraktor

Dokumentasi produk dan engineering untuk Arkhi ERP Kontraktor.

**Status:** baseline rancangan dan audit awal, bukan pernyataan bahwa seluruh modul telah diimplementasikan.

## Dokumen
- [Ringkasan keputusan dan status](./01-EXECUTIVE-BASELINE.md)
- [Product & Module Matrix](./02-PRODUCT-MODULE-MATRIX.md)
- [BRD](./03-BRD.md)
- [PRD](./04-PRD.md)
- [Solution Architecture](./05-SOLUTION-ARCHITECTURE.md)
- [Data Architecture & ERD](./06-DATA-ARCHITECTURE.md)
- [Transaction & Accounting Controls](./07-TRANSACTION-CONTROLS.md)
- [Security Baseline](./08-SECURITY-BASELINE.md)
- [Process Flows, DFD & Mermaid](./09-FLOWS.md)
- [UI/UX Standards](./10-UI-UX-STANDARDS.md)
- [Backlog & Decision Register](./11-DECISION-REGISTER.md)
- [Quality & Delivery Plan](./12-QUALITY-DELIVERY.md)
- [Vercel Deployment & Troubleshooting](./19-VERCEL-DEPLOYMENT.md)

## Source-of-truth rules
1. Prisma schema + migrations are the persistence contract.
2. NestJS domain services own business rules and posting orchestration.
3. Next.js is the web client; it must not re-implement authoritative financial or stock rules.
4. Posted accounting and inventory movements are immutable; corrections use reversal/replacement documents.
5. Every state-changing action requires authorization, validation, transaction boundary and audit evidence.
6. A documented entity is not implemented until code, migration, tests and operational evidence exist.

## Evidence labels
- **Observed:** read directly from current `development` branch or supplied reference.
- **Proposed:** target design requiring review.
- **Decision required:** business policy must be approved before implementation.
