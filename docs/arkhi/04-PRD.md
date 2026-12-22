# Product Requirement Document (PRD)

## Personas
Commercial; Estimator/QS; Project Manager/Site; Procurement; Warehouse; Subcontract Admin; Finance/AP/AR; Accountant; Executive.

## UX workflow
- List: title, contextual KPI, quick create, filter chip, saved view, server sort, pagination, permission-aware bulk action.
- Detail: document header/state, source links, line items, approval timeline, chatter/activity, attachments.
- Form: grouped fields, inline validation, line grid, sticky action bar; autosave draft tidak berarti approve/post.
- Modal untuk keputusan singkat; form kompleks memakai page/drawer lebar.
- Loading, empty, retryable error, optimistic update hanya untuk operasi aman.
- Mobile: daftar menjadi card/detail, form tidak overflow, action bar sticky.

## Functional requirements
### CRM/Tender
Customer/contact; duplicate checks; prospect owner/source/qualification/probability/next action/lost reason; tender calendar, invitation, checklist, submission; BOQ hierarchical line, UoM, quantity, spec, inclusion/exclusion; revision compare.

### Estimating/Sales
Cost build-up material/labor/equipment/subcontract/indirect/overhead/contingency/tax assumption; productivity and UoM conversion; margin vs markup eksplisit; quotation scope, validity, exclusions, terms, tax, revision; Won/Lost decision.

### Contract/Project Control
Contract value, scope, milestone, advance, retention, warranty, LD, tax clauses; Change Order versioned; WBS/schedule baseline/progress; RAB budget baseline; RAP execution budget mapped to cost code; budget check on PR/PO.

### Procurement/Inventory/Subcontract
PR → RFQ → vendor evaluation → PO → receipt/QC → bill → payment; 3-way match; multi-warehouse/location; append-only stock ledger; stock count/transfer/issue/return; subcontract package/SPK/measurement/certificate/retention; negative stock policy explicit.

### Finance/Accounting
AR progress invoice, advance, retention, credit note, receipt allocation; AP invoice, advance, retention, payment; cash/bank reconciliation; GL posting rules; manual journal controls; fiscal period states; TB/GL/BS/P&L/cashflow/project profitability tie-out.

### Platform
RBAC + company/project scope; ID/EN; light/dark/system; VAPID web push, opt-in, expiry/revocation; activity stream and attachment ACL.

## Non-functional requirements
- Financial/stock write path transactional and idempotent.
- Server-side pagination/filter/sort.
- DTO validation, strict whitelist, rate limit auth/export.
- Keyboard accessibility and readable contrast.
- Structured logs, trace ID, metrics and error monitoring.
- Backup/PITR and restore-tested RPO/RTO policy.

## Initial non-goals
Full microservices; AI auto approval/posting/payment; hard-coded legal/tax advice; full parity with specialist scheduling engines.
