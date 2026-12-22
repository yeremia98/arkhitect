# Quality, Delivery & Release Plan

## Test strategy
Unit tests: BOQ math/revisions; resource costing/productivity/margin; change order; budget availability; UoM and rounding; tax effective date; stock valuation; AP/AR allocation; retention/advance; journal balance/period/reversal; EAC/ETC/BAC.
Integration: real PostgreSQL posting flow; rollback when journal/audit/outbox fails; idempotency; concurrent PO budget guard; concurrent stock issue; cross-company IDOR; 3-way match; report reconciliation.
API/E2E: RBAC/data scope; create-submit-approve-post-reverse-close; frontend loading/empty/validation/failure/retry/mobile; VAPID opt-in/expiry/retry/deduplication.

## CI gates
Format, lint, typecheck, unit tests, Prisma validate/migration drift, backend/frontend builds, dependency/secret scanning, SAST/SBOM, posting integration tests, deployment approval. Do not report green unless CI evidence exists.

## Release controls
Additive/backward-compatible migrations where possible; backup + tested restore before destructive change; feature flags for risky posting; reconciliation after deploy. Rollback must consider committed financial/stock history; never blindly delete ledger data.

## Delivery sequence
1. Security and platform controls.
2. Company/fiscal period/COA/numbering/approval.
3. CRM → tender → BOQ → costing → quotation → contract.
4. Project WBS → RAB/RAP → schedule/progress.
5. PR/RFQ/PO → GRN/QC → stock ledger.
6. Subcontract and site execution.
7. AP/AR → cash/bank → GL.
8. Project profitability and financial reports.
9. Web Push, integrations, mobile and operational hardening.

## Demo scenarios
Tender revisions to contract; material request through PO/receipt/issue/project cost; subcontract opname/certificate/retention; customer progress to AR/receipt; month-end close with TB/BS/P&L tie-out; budget vs commitment vs actual vs forecast.
