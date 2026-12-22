# UI/UX Standards - Arkhi ERP

## Visual direction
TailAdmin base components with construction ERP IA. Neutral graphite/stone surfaces, restrained accent, semantic status colors only. Avoid generic saturated-blue gradients, glassmorphism berlebihan, KPI cards terlalu besar dan decorative charts. Dense but readable layout, 8px spacing rhythm, compact rows, consistent type scale. Light/dark/system theme. Bahasa Indonesia default, English optional.

## Shell
Sidebar grouped by business lifecycle; header global search/command, company/project context, notifications, language, theme, profile. Breadcrumbs + page title + contextual actions. Persisted layout and client navigation. Mobile nav drawer with contextual actions.

## Target menu
1. Beranda
2. Komersial: Customer, Prospect, Opportunity, Qualification, Tender, BOQ, Costing, Quotation, Negotiation
3. Kontrak & Proyek: Contract, Change Order, Project Register, WBS, Schedule, S-Curve, RAB, RAP, Progress/Opname
4. Pengadaan: PR, RFQ, Vendor Comparison, PO, Goods Receipt, QC
5. Persediaan: Item, Warehouse, Stock Ledger, Transfer, Issue, Return, Stock Count
6. Subkontraktor: Package, SPK, Measurement, Certificate, Retention
7. Pelaksanaan: Daily Site Report, Manpower, Equipment, QA/QC, HSE, Punch List
8. Keuangan: AP, AR, Advances, Retention, Cash & Bank, Tax
9. Akuntansi: COA, Journals, General Ledger, Trial Balance, Period Close
10. Laporan: Project P&L, Budget vs Actual, Cost Forecast, Cash Flow, AP/AR Aging, Financial Statements
11. Pengaturan: Company, Fiscal Period, Approval Matrix, Users, Roles, Permissions, Numbering, Audit Trail

## List/detail/form standards
List: KPI only when useful, search, filter chips, saved views, column chooser, server sorting, pagination, bulk action, export. Show totals and filters.
Detail: code/status/revision, source links, summary, lines, approval timeline, chatter, attachment, audit history.
Form: grouped fields, master autocomplete with scoped permissions, line grid with server revalidation, currency/rounding basis, version check, sticky action bar.
Posted financial/stock records cannot be destructively deleted; show reverse/correct workflow.

## Responsive
Desktop grid + detail panel; tablet reduced columns/filter drawer; mobile summary + row detail and no horizontal form overflow. Touch targets >=44px; keyboard/screen-reader semantics.

## Interaction contract
Create/edit/view/archive/delete only for permitted mutable records. Confirmation shows impact on stock, budget, AP/AR, GL. Toast is supplementary; validation/errors persist in view.
