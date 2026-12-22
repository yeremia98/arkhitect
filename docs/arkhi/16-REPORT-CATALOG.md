# Report Catalog & Reconciliation Logic

| Report | Grain | Core measure | Source of truth | Reconciliation |
|---|---|---|---|---|
| Tender Pipeline | opportunity/tender | weighted value, win rate | CRM + Tender | tender status/value |
| BOQ Revision Compare | item/revision | qty/rate/amount delta | BOQ revision lines | revision snapshots |
| Cost Estimate | costing revision/resource | material/labor/equipment/subcontract/overhead | costing lines | approved revision total |
| Contract Summary | contract/change order | original + approved variation | contract ledger | contract value |
| Project S-Curve | project/period | planned vs actual progress | schedule baseline + certified progress | progress measurement |
| RAB vs RAP | project/WBS/cost code | budget baseline vs execution budget | approved budget revisions | budget transfer history |
| Budget vs Commitment vs Actual | project/cost code/period | approved budget, PO commitment, actual, accrual, ETC, EAC | budget + PO + cost ledger | source docs |
| Stock On Hand | item/warehouse/location | quantity and valuation | stock ledger | opening + movements |
| Stock Card | item/location/period | movement in/out and balance | stock ledger | ledger running balance |
| PO Performance | vendor/project | cycle time, delivery variance | PR/PO/GRN | receipt dates/qty |
| AP Aging | vendor/due date | remaining payable | AP invoice + allocations | AP control account |
| AR Aging | customer/due date | remaining receivable | AR invoice + allocations | AR control account |
| Subcontract Cost | package/project | certified, paid, retention, balance | subcontract certificates + AP | subcontract payable |
| Project P&L | project/period | recognized revenue, direct cost, overhead, gross contribution | revenue/cost ledger + GL dimensions | GL reconciliation |
| Trial Balance | account/period | opening, debit, credit, closing | GL journal lines | debit=credit |
| General Ledger | account/date | running balance | posted journal lines | TB |
| Balance Sheet | account group/date | assets, liabilities, equity | GL | assets=liabilities+equity |
| Profit & Loss | account group/period | revenue, cost, expenses, net result | GL | net income to equity close |
| Cash Flow | account group/period | operating/investing/financing flows | cash/bank + GL mapping | cash closing balance |
| Monthly Turnover | company/project/month | invoiced vs recognized revenue (separate views) | AR + revenue ledger | GL/revenue tie-out |

## Mandatory report metadata
Every report displays company, date range/as-at date, currency, accounting basis, posting cutoff, filter scope, generated-at timestamp and data freshness. Distinguish invoice turnover from recognized revenue. Do not mix cash and accrual bases without labels.
