# Security Baseline & Review Checklist

**Batas:** dokumen ini baseline desain, bukan ISO/IEC 27001 certification, security audit opinion atau penetration-test report. Sertifikasi memerlukan ISMS berjalan, scope, risk assessment, SoA, policies, evidence, internal audit dan certification body.

## P0 code review items
1. Hapus JWT default secret; aplikasi gagal start jika secret absent/weak. Gunakan secret manager dan rotation.
2. Jangan simpan password_hash, PIN hash, refresh/reset token atau MFA secret dalam audit snapshot. Terapkan allowlist dan redaction.
3. Business mutation + audit append harus atomik atau memakai outbox untuk evidence yang terjamin.
4. Filter soft-deleted users pada login dan validasi account status tiap request.
5. Login throttle, credential stuffing defense, generic auth errors, session revocation dan MFA untuk privileged roles.
6. Verifikasi CORS allowlist, secure cookie, CSRF, CSP, HSTS dan TLS termination.

## Authorization
- Deny-by-default.
- Permission key: `domain.resource.action`, contoh `procurement.purchase-order.approve`.
- Scope company/project/branch, bukan role saja.
- Evaluasi permission untuk read/create/update/submit/approve/post/reverse/export/download.
- Segregation of duties; maker tidak approve transaksi sensitif sendiri tanpa exception terdokumentasi.
- Approval delegation harus date-limited dan audited.

## Data protection
- Data classification; encrypt transport/backup; vault for secrets.
- Argon2id preferred; jika bcrypt dipertahankan, benchmark cost dan migrate safely.
- VAPID private key hanya server side.
- Attachments di private object storage, signed access singkat, malware scan, permission check.
- Minimize audit data: field names dan masked values, bukan full sensitive row.
- Retention, deletion schedule dan legal hold policy.

## App security
DTO whitelist + forbidNonWhitelisted; rate limit login/OTP/reset/export; parameterized SQL; upload MIME/size/name restriction, scanning; SSRF egress control; CSP/HSTS; SBOM/dependency scan; object-level authorization/IDOR checks; explicit DTO mapping; idempotency + unique constraints.

## Audit and monitoring
Actor, action, entity type/id, company/project scope, UTC timestamp, request/correlation ID, source IP per policy, user agent, result, reason, approval context, changed field names and redacted values. Audit append-only and separately permissioned. Alert on role changes, login bursts, mass export, journal reversal, stock adjustment and approval bypass. Clock synchronization and log protection.

## Web Push VAPID
Explicit user opt-in; subscription endpoint/p256dh/auth protected, device metadata, created/last_seen/revoked. Private key server only. Outbox commits with business transaction; worker sends later. Revoke 404/410 endpoints; bounded exponential retry for transient failure. Payload must not expose sensitive details on lock screen.

## ISO readiness evidence
Asset inventory, access review, risk treatment, supplier register, secure SDLC, change approval, incident log, backup restore test, vulnerability remediation, awareness, BCP, internal audit, management review.
