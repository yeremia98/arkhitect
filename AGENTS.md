# Arkhi Engineering Agent Guide

## Product identity
Arkhi is a construction contractor ERP, separate from SISCOM products.

## Mandatory workflow
- Read `docs/arkhi/README.md` and relevant domain specifications before code changes.
- All work on `development`; never push directly to `main`.
- Inspect current branch/file state before updates; do not overwrite user changes blindly.
- Keep changes small, reviewable and tied to requirement/issue.
- Update docs, schema, tests and implementation together when domain behavior changes.

## Architecture
- NestJS domain services own business invariants.
- Next.js is API client; do not duplicate authoritative rules.
- Prisma schema + migrations are persistence source.
- Use Decimal/BigInt-safe serialization.
- Financial/stock posting: idempotent, transactional, permission-checked and audited.
- Posted documents/ledgers immutable; use reversal/adjustment.
- No silent writes to main.

## Security
- No default secrets, credentials, tokens or real customer data.
- Deny-by-default authorization with action and data scope.
- Redact secrets/credentials before audit.
- Upload/export require object-level permissions.
- Never represent checklist as ISO certification or pentest completion.

## UX
- Indonesian default, English optional.
- Light/dark/system theme.
- TailAdmin is component baseline, not product IA.
- Avoid ecommerce placeholders and saturated blue gradient styling.
- CRUD covers loading, empty, validation, error, permission and mobile states.

## Completion report
List changed files, commit SHA, tests actually run, tests not run and unresolved risks.
