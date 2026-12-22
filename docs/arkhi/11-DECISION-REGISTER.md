# Decision Register & Prioritized Backlog

## Decisions proposed
| ID | Topic | Recommended default | Alternative | Owner |
|---|---|---|---|---|
| ADR-001 | Architecture | Modular monolith NestJS + Next.js SPA-like UX | Microservices immediately | Product/Engineering |
| ADR-002 | Database | PostgreSQL | MySQL/MariaDB | Architect |
| ADR-003 | Accounting basis | Accrual + double-entry + period controls | Cash basis for selected management reports | Finance |
| ADR-004 | Inventory valuation | Weighted average per company/item/warehouse policy | FIFO/specific ID | Finance/Warehouse |
| ADR-005 | Costing model | Resource-based rate build-up; margin/markup separate | Lump sum rate only | Estimator |
| ADR-006 | Revenue recognition | Contract/accounting policy driven | Invoice/cash management view | Accountant |
| ADR-007 | Tax | Configurable codes and effective dates | Fixed Indonesia-only logic | Tax Advisor |
| ADR-008 | Tenant model | company_id scope, single DB initially | DB/schema per tenant | Product |
| ADR-009 | Project budget | RAB control baseline; RAP execution budget | One combined budget | PMO/Finance |
| ADR-010 | Currency | Functional currency per company + transaction currency | IDR only | Finance |
| ADR-011 | Numbering | Per company/branch/fiscal year/document type | Global sequence | Operations |
| ADR-012 | Web push | VAPID + transactional outbox + opt-in | Polling only | Engineering/Security |

## P0 before financial production
- Remove JWT default secret; secure configuration startup validation.
- Redact credential fields from audit; make evidence atomic.
- Soft-delete auth filters and endpoint authorization matrix.
- Confirm Company/Fiscal Period data scope.
- Approve journal posting engine and reversal design.
- Approve stock valuation and negative stock policy.
- Approve revenue, tax and retention rules.
- Add idempotency/concurrency/rollback tests.

## Delivery backlog
P1: company, branch, fiscal period, currency, numbering, authorization, approval, cost code, UoM, document state machine, revision engine, attachments/activity.
P2: opportunity/tender, BOQ revisions, resource costing, quotation revisions, negotiation, award, contract.
P3: WBS/schedule, RAB/RAP, budget commitments, PR/RFQ/PO, GRN, stock ledger, subcontract.
P4: AP/AR, cash/bank, payment allocation, GL, close, financial reports, project P&L and budget-vs-actual.
P5: replace generic TailAdmin IA/dashboard, finish ID/EN, responsive transactions, web push/outbox/worker.

## Revision governance
Approved change updates this register, BRD/PRD/ADR and migration/API impact. Record author, date, rationale, prior/new decision, impact and approval; never rewrite approved history silently.
