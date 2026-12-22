# Arkhi Domain Engineering Skill

Use when adding or modifying construction ERP workflows.

## Required reading
- `docs/arkhi/02-PRODUCT-MODULE-MATRIX.md`
- `docs/arkhi/06-DATA-ARCHITECTURE.md`
- `docs/arkhi/07-TRANSACTION-CONTROLS.md`
- `docs/arkhi/08-SECURITY-BASELINE.md`

## Domain design sequence
1. Define aggregate, lifecycle and invariants.
2. Map source and target documents; preserve source revision IDs.
3. Define master references, FK, unique keys and indexes.
4. Define approval and segregation-of-duties rules.
5. Define ledger/accounting impact before implementation.
6. Define atomic transaction boundary and idempotency.
7. Define audit event and transactional outbox payload.
8. Implement domain service and DTO validation.
9. Implement API authorization and company/project scope.
10. Add unit, integration, API and reconciliation tests.
11. Implement UI states and mobile behavior.
12. Update docs and release/runbook.

## Prohibited shortcuts
- Never post financial/stock movement from frontend.
- Never use floating point for money.
- Never update posted ledger rows in-place.
- Never destructively delete posted documents.
- Never assume receipt, invoice, tax, revenue recognition or retention treatment without approved policy.
