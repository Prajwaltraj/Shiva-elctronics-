# Shiva's Electronics & Home Appliances: Application Security Policy & STRIDE Controls

**Governing Standard**: `AGENTS.md` (Strict Non-Negotiables & Statutory Anchors)  
**Security Posture**: Production Hardened, Zero-Trust Architecture  
**Vulnerability Disclosure**: RFC 9116 Compliant (`/.well-known/security.txt`)  

---

## 1. Vulnerability Disclosure Policy (RFC 9116)

We welcome responsible security disclosures from independent security researchers. If you identify a security vulnerability in Shiva's Electronics & Home Appliances website or backend APIs:

* **Contact Email**: `{{SECURITY_CONTACT_EMAIL}}`
* **Encryption Key**: Published via RFC 9116 at `https://shivaselectronics.in/.well-known/security.txt`
* **Preferred Language**: English, Kannada
* **Canonical URL**: `https://shivaselectronics.in/.well-known/security.txt`
* **Policy**: We commit to acknowledging receipt of reported vulnerabilities within 24 hours, evaluating severity, and keeping researchers informed throughout remediation. Please do not access, alter, or destroy customer personal data during testing.

---

## 2. STRIDE Threat Model Mitigations

| Threat Category | Potential Attack Vector | Applied Engineering Mitigation in Shiva's Electronics Codebase |
| :--- | :--- | :--- |
| **Spoofing Identity** | Fake admin login, forged session cookies, token impersonation | * Argon2id password hashing (memory cost 64MB, time cost 3).<br>* Mandatory RFC 6238 TOTP Multi-Factor Authentication with QR provisioning.<br>* Zero browser storage of tokens; auth tokens stored exclusively in `httpOnly`, `Secure`, `SameSite=Strict` cookies.<br>* Automatic account lockout for 30 minutes after 5 consecutive failed attempts. |
| **Tampering with Data** | NoSQL query operator injection (`$gt`, `$ne`, `$where`), parameter tampering, webhook forgery | * Strict Zod validation on every endpoint body, query, and path parameter.<br>* Recursive custom NoSQL injection sanitizer (`apps/api/src/middleware/mongoSanitize.ts`).<br>* HMAC-SHA256 signature verification (`X-Shivas-Signature`) on all internal webhooks.<br>* Cryptographic AEAD authenticated encryption (AES-256-GCM) with random IVs and integrity authentication tags. |
| **Repudiation** | Denying an administrative action (e.g. deleting an offer, purging an inquiry) | * Immutable `AuditLog` collection capturing actor ID, high-level action, target entity, timestamp, and client IP hash.<br>* 180-day retention index complying with CERT-In 2022 direction.<br>* No raw PII recorded in audit trails. |
| **Information Disclosure** | Leakage of customer phone numbers, exposed database dumps, unencrypted network traffic | * Phone numbers encrypted at rest via AES-256-GCM in MongoDB.<br>* Deterministic HMAC-SHA256 phone hashing for duplicate detection without decrypting.<br>* PII never emitted in console logs or error responses (`apps/api/src/utils/logger.ts`).<br>* Transport strictly encrypted via TLS 1.3 enforced by Cloudflare WAF.<br>* Strict Content Security Policy (CSP), frameguard, and anti-sniff headers via Helmet. |
| **Denial of Service** | Volumetric HTTP floods, API brute-force attacks, slowloris | * Multi-tiered rate limiting: General API limited to 100 req/15min; Auth endpoints strictly limited to 5 req/15min per IP (`apps/api/src/app.ts`).<br>* Anti-bot honeypot fields on public enquiry and service forms.<br>* Static assets served via Cloudflare global edge caching. |
| **Elevation of Privilege** | Showroom staff attempting owner-only actions (audit review, deal broadcasts) | * Role-Based Access Control (`requireRole(['owner'])`) enforced at route level.<br>* Strict JWT claim validation ensuring tamper-proof role enforcement. |

---

## 3. Dependency & Supply Chain Security

* **Pinned Exact Versions**: All dependencies in `package.json` are pinned to exact versions (zero floating `^` or `~` operators).
* **NPM Audit Clean**: Monorepo maintains **0 vulnerabilities** across all workspace packages (`apps/web` and `apps/api`).
* **Pre-Commit Secrets Scanning**: Gitleaks pre-commit hook active in `.git/hooks/pre-commit` preventing accidental commits of `.env` files or secret keys.
* **No Third-Party Trackers**: Zero external fonts, scripts, Google Analytics, Facebook Pixels, or third-party CDNs. `Noto Sans Kannada` font is 100% self-hosted in `apps/web/public/fonts/`.
