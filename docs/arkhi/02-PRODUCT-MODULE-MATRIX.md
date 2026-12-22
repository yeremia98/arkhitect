# Product & Module Matrix

Semua modul adalah **target scope**, kecuali yang disebut sudah terlihat di repo.

| Domain | Modul | Fungsi inti | Integrasi / output | Status baseline |
|---|---|---|---|---|
| Platform | Tenant & Company | legal entity, cabang, periode, multi-company | scoping transaksi | Proposed |
| Platform | Identity & Access | user, role, permission, approval delegation | akses/audit | Users/Roles terlihat |
| Master | Master Data | customer, vendor, contact, employee, UoM, currency, tax | referensi lintas domain | Customer terlihat; lainnya target |
| CRM | Prospect & Opportunity | lead, qualification, expected value, pipeline | tender/quotation | Prospect/source terlihat |
| Tender | Tender Management | package, scope, deadline, submission checklist | BOQ | Proposed |
| Estimating | BOQ | item pekerjaan, quantity, unit, revision, approval | costing/quotation | Proposed |
| Estimating | Costing | material, labor, equipment, subcontract, overhead, risk | estimate baseline | Proposed |
| Sales | Quotation | offer, revision, validity, negotiation | contract | Proposed |
| Contract | Contract & Change Order | scope, price, retention, advance, variation | budget/revenue | Proposed |
| Project Control | WBS & Schedule | WBS, activities, dependencies, baseline/progress | S-curve/EVM | Proposed |
| Project Control | RAB | budget pemilik/kontrak per WBS/cost code | budget control | Proposed |
| Project Control | RAP | execution budget internal | procurement/commitment | Proposed |
| Procurement | PR/RFQ/PO | demand, quotation vendor, comparison, approval | receipt/AP | Proposed |
| Warehouse | Receiving & QC | receipt, inspection, discrepancy | stock ledger/AP matching | Proposed |
| Warehouse | Inventory | item, warehouse, bin, lot/serial, transfer, issue | job cost | Proposed |
| Subcontract | Subcontract Management | package, SPK, measurement, retention | progress claim/AP | Proposed |
| Execution | Site & Progress | daily report, manpower, equipment, owner/subcon opname | progress evidence | Proposed |
| Quality/HSE | QA/QC & Safety | ITP, inspection, NCR, punch list, permit, incident | acceptance/HSE KPI | Proposed |
| Finance | AP/AR | vendor invoice, progress billing, credit note, aging | GL/cashflow | Proposed |
| Finance | Cash & Bank | receipt/disbursement, reconciliation | GL | Proposed |
| Finance | Tax & Fixed Assets | tax codes, asset register, depreciation | tax report/GL | Proposed |
| Accounting | General Ledger | COA, journals, posting, close, trial balance | statements | Proposed |
| Cost Control | Project Cost Ledger | actual, commitment, accrual, forecast | project P&L/EAC | Proposed |
| Reporting | Operational & Financial Reports | project, budget, aging, GL, P&L, balance sheet | management | Proposed |
| Collaboration | Activity & Documents | chatter, versioning, approval, attachments | traceability | Platform partial |
| Integration | Web Push & Outbox | VAPID subscriptions, retries | workflow notice | Proposed |
| Governance | Audit & Compliance | immutable event, audit logs, access review | investigation evidence | AuditLog schema terlihat |

## Shared capabilities
- Numbering per company/fiscal year/branch/document type.
- Multi-currency and dated exchange rates.
- UoM conversion and precision.
- Tax configuration, rounding and withholding policy.
- Approval matrix by amount, project, company, cost code and risk.
- Attachments, versioning, comments, activity timeline.
- Import/export with validation report and idempotent batch reference.
- Saved filters, pagination, server-side sorting and permission-aware search.
- Audit event, correlation ID, idempotency key and outbox.
- Localization ID/EN and locale-aware money/date/number formatting.
