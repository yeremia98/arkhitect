# Menu to Domain / API / Data Ownership Map

| Menu | Bounded context | Resource utama | Command penting | Reporting source |
|---|---|---|---|---|
| Customer | CRM/Master | Customer, Contact | create, update, deactivate | Customer analytics |
| Prospect | CRM | Prospect, StatusHistory | qualify, assign, convert, mark-lost | Pipeline |
| Opportunity | CRM | Opportunity, Activity | advance-stage, close-won/lost | Weighted pipeline |
| Tender | Tender | Tender, Submission | invite, submit, withdraw | Tender register |
| BOQ | Estimating | BOQHeader, BOQRevision, BOQItem | revise, submit, approve | BOQ comparison |
| Costing | Estimating | CostingRevision, CostingLine | calculate, revise, approve | Cost build-up |
| Quotation | Sales | QuotationRevision, Terms | issue, revise, withdraw | Quotation conversion |
| Contract | Contract | Contract, ChangeOrder | activate, vary, close | Contract register |
| Project | Project Control | Project, WBS, Schedule | baseline, update-progress, close | Portfolio |
| RAB | Project Control | RABRevision, RABLine | revise, approve, transfer-budget | Budget control |
| RAP | Project Control | RAPRevision, RAPLine | revise, approve, reforecast | Execution budget |
| Purchase Request | Procurement | PR, PRLine | submit, approve, reject | Demand |
| RFQ | Procurement | RFQ, VendorQuote | invite, evaluate, recommend | Vendor analysis |
| Purchase Order | Procurement | PO, POLine | approve, amend, cancel | Commitment |
| Goods Receipt | Warehouse | GRN, GRNLine, Inspection | receive, inspect, accept, reject | Receipt performance |
| Inventory | Warehouse | StockLedger, Reservation | transfer, issue, return, count | On-hand/valuation |
| Subcontract | Subcontract | WorkOrder, Measurement, Certificate | certify, approve, post | Subcontract cost |
| Daily Site Report | Execution | DailyReport, Manpower, EquipmentUse | submit, approve | Site productivity |
| Owner Opname | Execution | ProgressMeasurement, Certificate | measure, certify, bill | Earned progress |
| AP | Finance | APInvoice, Allocation, Payment | match, post, pay | AP aging |
| AR | Finance | ARInvoice, Receipt, Allocation | issue, post, allocate | AR aging |
| General Ledger | Accounting | Journal, JournalLine | post, reverse, close-period | GL/TB |
| Project P&L | Reporting | ProjectCostLedger, RevenueLedger | refresh/reconcile | Project profitability |
| Budget vs Actual | Reporting | BudgetSnapshot, Commitment, Actual | snapshot/reconcile | Cost control |
| Audit Trail | Governance | AuditEvent | search/export | Security review |

## API convention
Use nouns for resources and explicit commands for state transitions, e.g.:
- `POST /api/v1/boq/:id/revisions`
- `POST /api/v1/boq-revisions/:id/submit`
- `POST /api/v1/boq-revisions/:id/approve`
- `POST /api/v1/purchase-orders/:id/post`
- `POST /api/v1/stock-issues/:id/post`
- `POST /api/v1/journals/:id/reverse`

Every command must authorize action + company/project scope, validate current state/version, emit audit evidence, and be idempotent when a retry can duplicate effects.
