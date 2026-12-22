# Accounting Posting Matrix (Draft for Finance Approval)

**Status: illustrative design. Not approved accounting policy.** Account mapping must be configured by company, tax treatment, inventory ownership and reporting framework.

| Business event | Debit | Credit | Source ledger |
|---|---|---|---|
| Stock receipt accepted, invoice pending | Inventory | Goods Received / Invoice Not Received | Stock ledger + GR/IR |
| Vendor invoice matched to receipt | GR/IR; recoverable input tax where permitted | Trade Payables | AP subledger |
| Material issued to job | Project WIP / Direct Material Cost | Inventory | Stock ledger + project cost |
| Service invoice approved | Direct Project Cost / WIP | Trade Payables | AP subledger |
| Subcontract progress certified | Subcontract WIP / Project Cost | Subcontract Payable | Subcontract certificate |
| Owner progress certified, billing not yet issued | Contract Asset / Unbilled Receivable (policy dependent) | Construction Revenue (if recognized) | Progress/revenue ledger |
| AR invoice issued | Trade Receivables | Contract Asset / Revenue + Output Tax per policy | AR subledger |
| Customer receipt allocated | Bank | Trade Receivables | Bank + AR |
| Customer advance received | Bank | Customer Advances | Cash receipt |
| Supplier advance paid | Supplier Advances | Bank | AP/payment |
| Supplier payment | Trade Payables | Bank | AP/payment |
| Retention withheld from subcontract payment | Subcontract Payable | Bank + Retention Payable | AP/retention |
| Depreciation | Depreciation Expense | Accumulated Depreciation | Fixed asset |
| Approved stock loss | Inventory Loss / Project Cost | Inventory | Stock adjustment |

## Controls
- Journal entry balances in functional currency; transaction currency and FX gain/loss are separately handled.
- Posting date must belong to an open fiscal period.
- All posted lines have company, account and dimensions required by account policy.
- Source document unique constraint prevents duplicate posting.
- Posted journal is immutable. Reversal points to original journal and records reason.
- No direct UI editing of journal balances.
- Reconciliation keys connect source document, subledger entry, stock/project cost ledger and journal line.
