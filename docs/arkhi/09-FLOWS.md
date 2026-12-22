# Process Flows, DFD & Integration Maps

## System context DFD
```mermaid
flowchart LR
 Owner[Owner / Director] --> ERP((Arkhi ERP))
 Comm[Commercial / Estimator] --> ERP
 PM[Project / Site Team] --> ERP
 Vendor[Vendor / Subcontractor] <--> ERP
 Customer[Customer] <--> ERP
 Finance[Finance / Accounting] <--> ERP
 ERP <--> Bank[Bank / Payment Provider]
 ERP <--> Tax[Tax / e-Faktur provider]
 ERP --> Reports[Management Reports]
```

## Level 1 DFD
```mermaid
flowchart TB
 U[Internal Users] --> IAM[1. Identity & Authorization]
 IAM --> CRM[2. CRM and Tender]
 CRM --> EST[3. BOQ / Costing / Quotation]
 EST --> CONTRACT[4. Contract & Project Setup]
 CONTRACT --> CONTROL[5. Project Control / RAB / RAP]
 CONTROL --> PROC[6. Procurement & Subcontract]
 PROC --> INV[7. Inventory / Site Execution]
 INV --> FIN[8. AP / AR / Cash]
 FIN --> GL[9. General Ledger]
 GL --> REP[10. Reporting & Close]
 CRM <--> D1[(Master Data)]
 EST <--> D2[(Commercial Revisions)]
 CONTROL <--> D3[(Project Baselines)]
 PROC <--> D4[(Procurement Documents)]
 INV <--> D5[(Stock & Progress Ledgers)]
 FIN <--> D6[(Subledgers)]
 GL <--> D7[(Journal Ledger)]
 IAM --> AUD[(Audit & Activity)]
 CRM --> AUD
 EST --> AUD
 CONTROL --> AUD
 PROC --> AUD
 INV --> AUD
 FIN --> AUD
 GL --> AUD
```

## Procurement-to-pay
```mermaid
sequenceDiagram
 participant Site
 participant PM
 participant Procurement
 participant Warehouse
 participant Finance
 participant GL
 Site->>PM: Submit material/service demand
 PM->>Procurement: Approve PR and budget check
 Procurement->>Procurement: RFQ and vendor evaluation
 Procurement->>Finance: Submit PO for approval
 Finance-->>Procurement: Approve within delegation
 Procurement->>Warehouse: Expected delivery notice
 Warehouse->>Warehouse: GRN and quality inspection
 Warehouse->>GL: Stock receipt / GRIR posting
 Procurement->>Finance: Vendor invoice
 Finance->>Finance: 3-way match (PO, GRN, invoice)
 Finance->>GL: AP journal posting
 Finance->>GL: Payment allocation
```

## Order-to-cash
```mermaid
sequenceDiagram
 participant QS
 participant PM
 participant Customer
 participant AR
 participant GL
 QS->>PM: Submit measured progress
 PM->>PM: Review evidence and certify
 PM->>Customer: Submit progress claim
 Customer-->>AR: Approved certificate / billing notice
 AR->>AR: Create invoice, tax and retention split
 AR->>GL: Post receivable and revenue/contract balance per policy
 Customer->>AR: Payment
 AR->>GL: Receipt and allocation
```

## Revision lifecycle
```mermaid
stateDiagram-v2
 [*] --> Draft
 Draft --> Submitted
 Submitted --> InReview
 InReview --> Approved
 InReview --> Rejected
 Rejected --> Draft
 Approved --> Superseded
 note right of Approved: Immutable snapshot; next edit creates new revision
```

## Events
BoqRevisionApproved; CostingRevisionApproved; QuotationIssued; ContractAwarded; ChangeOrderApproved; PurchaseOrderApproved; GoodsReceiptAccepted; StockIssuedToProject; SubcontractMeasurementCertified; CustomerProgressCertified; APInvoicePosted; ARInvoicePosted; PaymentAllocated; JournalPosted; FiscalPeriodClosed.

Events include event_id, occurred_at, aggregate_id/version, company_id and correlation_id. Consumers must be idempotent.
