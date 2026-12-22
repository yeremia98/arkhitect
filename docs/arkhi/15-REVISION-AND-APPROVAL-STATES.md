# Revision, Approval & Document State Standards

## Generic lifecycle
Draft → Submitted → In Review → Approved / Rejected → Issued / Posted → Closed.
Document-specific state sets may omit or add states, but transitions are explicit commands.

## Revision aggregate
Each revision header should store:
- id, document_id, revision_no, parent_revision_id
- source_document_type/id/revision_id
- status, reason_for_change, effective_date
- content_hash / snapshot_hash
- created_by/created_at, submitted_by/submitted_at
- approved_by/approved_at, rejected_by/rejected_at, rejection_reason
- superseded_by_revision_id, row_version

Lines are owned by one revision. Do not mutate approved revision lines.

## Approval instance
Approval policy evaluation snapshots:
- policy_version and conditions evaluated
- ordered or parallel approval steps
- assigned approver and delegation used
- action, timestamp, comment, decision
- maker-checker conflicts and override reason
- escalation/deadline

## Required transition guards
- Draft → Submitted: mandatory fields and line checks pass.
- Submitted → In Review: approval chain resolved.
- In Review → Approved: authorized approver, no maker conflict or approved exception.
- Approved → Issued/Posted: posting validation and period/budget/stock checks pass.
- Posted → Reversal: separate permission, reason and linked reversal document.
- Rejected → Draft: revision changes or resubmission tracked; preserve rejected snapshot.

## Concurrency
Include row_version or updated_at optimistic check in update/approve commands. A stale request returns conflict and reload guidance. Use DB constraints for invariants that can be expressed in SQL; do not rely on UI-only validation.
