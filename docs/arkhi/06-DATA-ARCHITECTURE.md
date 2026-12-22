# Data Architecture, ERD & Data Dictionary Baseline

## Prinsip
- Normalisasi master dan transaction identity.
- Header/lines terpisah.
- Revisions immutable setelah approval.
- Ledgers append-only; saldo adalah projection.
- Company scope explicit.
- FK restrictive untuk historical references.
- Soft delete untuk master/draft; posted record diperbaiki via reversal/adjustment.
- Audit event terpisah dari document history dan journal.

## Baseline schema yang diamati
users, roles, customers, project_categories, projects, prospects, lead_sources, prospect_status_histories, audit_logs. Project berelasi ke customer/category, parent project dan user audit. Prospect berelasi opsional ke project/customer/source/assigned user dan status history. Database provider PostgreSQL.

## Target entity inventory

| Bounded context | Tables / entities |
|---|---|
| Platform | companies, company_users, branches, fiscal_years, fiscal_periods, currencies, exchange_rates, document_sequences, permissions, role_permissions, user_roles, approval_policies, approval_steps, approval_instances, approval_actions |
| Master | customers, customer_contacts, vendors, vendor_contacts, employees, units_of_measure, uom_conversions, item_categories, items, item_tracking_policies, warehouses, warehouse_locations, tax_codes, payment_terms, cost_codes |
| CRM | prospects, prospect_status_histories, opportunities, opportunity_stages, opportunity_activities, lost_reasons |
| Tender | tenders, tender_documents, tender_participants, tender_submissions, boq_headers, boq_revisions, boq_sections, boq_items, boq_item_resources |
| Estimating | costing_headers, costing_revisions, costing_lines, resource_rates, productivity_norms, overhead_rules, risk_allowances, quotation_headers, quotation_revisions, quotation_lines, quotation_terms, negotiation_events |
| Contract | contracts, contract_lines, contract_payment_terms, contract_retention_rules, change_orders, change_order_lines, contract_revision_links |
| Project control | project_wbs, project_activities, schedule_baselines, schedule_activity_links, rab_headers, rab_revisions, rab_lines, rap_headers, rap_revisions, rap_lines, budget_controls, budget_snapshots |
| Procurement | purchase_requests, purchase_request_lines, rfqs, rfq_vendor_quotes, vendor_evaluations, purchase_orders, purchase_order_lines, goods_receipts, goods_receipt_lines, quality_inspections |
| Inventory | stock_ledger, stock_reservations, stock_transfers, stock_transfer_lines, stock_issues, stock_issue_lines, stock_returns, stock_counts, stock_count_lines, inventory_valuation_layers |
| Subcontract | subcontract_packages, subcontract_work_orders, subcontract_measurements, subcontract_measurement_lines, subcontract_certificates, subcontract_retention_movements |
| Execution | daily_site_reports, daily_manpower, daily_equipment_usage, progress_measurements, progress_measurement_lines, inspection_requests, inspection_results, non_conformance_reports, punch_lists, hse_permits, hse_incidents, equipment_assets, equipment_maintenance |
| Finance | ap_invoices, ap_invoice_lines, ap_credit_notes, ap_payments, ap_payment_allocations, ar_invoices, ar_invoice_lines, ar_credit_notes, ar_receipts, ar_receipt_allocations, advances, retentions, bank_accounts, bank_transactions, bank_reconciliations, fixed_assets, depreciation_runs |
| Accounting | chart_of_accounts, journals, journal_lines, posting_rules, posting_batches, fiscal_closings, account_reconciliations, tax_transactions |
| Governance | audit_events, document_attachments, document_comments, activity_events, notification_subscriptions, notification_outbox, integration_outbox, idempotency_records, import_batches, import_errors |

Ini katalog target, bukan mandat membuat semua tabel sekaligus. Setiap module membutuhkan lifecycle, FK, indexes dan transaction design.

## Logical ERD

```mermaid
erDiagram
 COMPANY ||--o{ PROJECT : owns
 CUSTOMER ||--o{ PROJECT : commissions
 CUSTOMER ||--o{ PROSPECT : relates
 PROSPECT ||--o{ OPPORTUNITY : qualifies
 OPPORTUNITY ||--o{ TENDER : enters
 TENDER ||--o{ BOQ_REVISION : scopes
 BOQ_REVISION ||--o{ COSTING_REVISION : estimates
 COSTING_REVISION ||--o{ QUOTATION_REVISION : prices
 QUOTATION_REVISION ||--o| CONTRACT : awarded_as
 CONTRACT ||--o{ CHANGE_ORDER : varies
 CONTRACT ||--o{ PROJECT : establishes
 PROJECT ||--o{ PROJECT_WBS : breaks_down
 PROJECT ||--o{ RAB_REVISION : budgets
 PROJECT ||--o{ RAP_REVISION : executes_against
 PROJECT ||--o{ PURCHASE_REQUEST : consumes
 PURCHASE_ORDER ||--o{ GOODS_RECEIPT : fulfilled_by
 GOODS_RECEIPT ||--o{ STOCK_LEDGER : creates
 STOCK_ISSUE ||--o{ STOCK_LEDGER : creates
 PROJECT ||--o{ AP_INVOICE : incurs
 PROJECT ||--o{ AR_INVOICE : bills
 JOURNAL ||--|{ JOURNAL_LINE : contains
 CHART_OF_ACCOUNTS ||--o{ JOURNAL_LINE : classifies
```

## COA proposal (illustrative template)
| Range | Group | Example |
|---|---|---|
| 1-xxxx | Assets | 1101 Cash, 1201 Trade Receivables, 1301 Inventory, 1501 Fixed Assets |
| 2-xxxx | Liabilities | 2101 Trade Payables, 2201 Tax Payable, 2301 Customer Advances, 2401 Retention Payable |
| 3-xxxx | Equity | 3101 Share Capital, 3201 Retained Earnings |
| 4-xxxx | Revenue | 4101 Construction Contract Revenue, 4201 Variation Revenue |
| 5-xxxx | Direct Cost | 5101 Material, 5201 Labor, 5301 Equipment, 5401 Subcontract |
| 6-xxxx | Project Overhead | 6101 Site Overhead, 6201 Head Office Allocation |
| 7-xxxx | Other Income/Expense | 7101 Finance Income, 7201 Finance Cost |
| 8-xxxx | Tax/Exceptional | 8101 Income Tax Expense, 8201 Other Exceptional |

COA final wajib disetujui accounting owner dan disesuaikan framework pelaporan. Gunakan dimensi company/project/cost code/branch/department, jangan mengode semua dimensi ke nomor akun.

## FK/index baseline
Unique (company_id, document_type, fiscal_year_id, document_number). Index (company_id, project_id, status, document_date). Semua *_id memiliki FK kecuali external refs yang didokumentasikan. Ledger index (company_id, warehouse_id, item_id, movement_at) dan (source_type, source_id, source_line_id). Journal index (company_id, fiscal_period_id, journal_date), (source_type, source_id), (account_id, project_id, cost_code_id). Hindari FK polimorfik tanpa registry.
