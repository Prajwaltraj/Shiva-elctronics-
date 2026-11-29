# Shiva's Electronics & Home Appliances: Engineering Walkthrough

**Project**: Shiva's Electronics & Home Appliances (Bhadravathi, Karnataka)  
**Governing Standard**: `AGENTS.md` (Strict Non-Negotiables & Statutory Framework)

---

## Phase 3: Backend API, Admin Dashboard & Real-Time Deal Management

**Status**: Completed & Verified  
**Commit**: `c0b06e4`

### Summary of Completed Phase 3 Work:
1. **Express LTS + TypeScript API** (`apps/api`) with Zod boot validation, Helmet CSP, CORS allowlist, and rate limiting.
2. **AES-256-GCM authenticated encryption** for customer phone numbers and deterministic HMAC-SHA256 indexing.
3. **Argon2id password hashing + RFC 6238 TOTP MFA** for admin showroom authentication.
4. **Mongoose strict models** with automated 12-month DPDP TTL index (`Enquiry`) and 180-day CERT-In TTL index (`AuditLog`).
5. **Real-Time Festive Deals Manager** with WhatsApp broadcast webhook trigger for opted-in customers (`POST /api/offers/:id/notify`).
6. **Admin Dashboard UI** (`apps/web/src/components/admin/AdminDashboard.tsx`) with 2-step TOTP MFA, deals manager, stock toggles, customer inbox with DPDP erasure button, service ticket manager, and CERT-In audit log viewer.

---

## Phase 4: n8n Automation Workflows & Integrations

**Status**: Completed & Verified  
**Review Gate**: Ready for Phase 5 (Compliance Documentation, Security Hardening & Prelaunch Audits)

### 1. What Changed in Phase 4

#### A. Architecture & HMAC-SHA256 Webhook Security
* Designed a zero-trust webhook bridge between Express API (`apps/api`) and private self-hosted n8n instance (`automation/n8n`).
* **Cryptographic Signing (`apps/api/src/utils/webhook.ts`)**:
  * Every event payload is signed using an HMAC-SHA256 signature passed in the `X-Shivas-Signature` header with a synchronized timestamp `X-Shivas-Timestamp`.
  * n8n workflows verify the signature via constant-time buffer comparison (`crypto.timingSafeEqual`) before executing any automation logic.
* **CLI Verification Tool (`automation/n8n/scripts/verify-webhook.js`)**:
  * Standalone Node.js utility to generate or verify HMAC-SHA256 signatures for manual workflow testing.

#### B. 10 Production n8n Workflows (`automation/n8n/workflows/`)

| # | File Name | Trigger | Compliance & Operational Function |
| :--- | :--- | :--- | :--- |
| **01** | `01-new-enquiry-routing.json` | Webhook (`POST /webhook/new-enquiry`) | Validates HMAC signature, formats showroom owner alert (`+91 90357 15455`), sends automated bilingual WhatsApp acknowledgment to customer, and logs to internal audit trail. |
| **02** | `02-service-request-ticketing.json` | Webhook (`POST /webhook/service-request`) | Assigns specialized technician team (HVAC, TVs, Major Appliances) based on appliance category and customer locality (VISL, Hutha, Old Town), and sends customer visit window. |
| **03** | `03-offer-expiry-lifecycle.json` | Daily Cron at 00:01 IST (`18:01 UTC`) | Audits active showroom offers, auto-deactivates expired deals to prevent dark-pattern claims (CCPA 2023), and sends daily alert to showroom manager. |
| **04** | `04-consent-review-request.json` | Daily Cron at 10:00 AM IST (`04:30 UTC`) | IS 19000:2022 review moderation compliance: dispatches a single feedback invitation strictly to customers fulfilled 3 days prior with marketing consent and an explicit `STOP` opt-out mechanism. |
| **05** | `05-dpdp-data-rights.json` | Webhook (`POST /webhook/dpdp-rights`) | Executes DPDP Act 2023 Data Principal rights (Access, Correction, Erasure) and generates a verifiable Cryptographic Erasure Certificate with Grievance Officer signoff. |
| **06** | `06-retention-sweeper.json` | Monthly Cron (1st at 03:00 AM IST) | Audits MongoDB 12-month TTL data eviction under DPDP Act 2023 Sec 8(7) and issues compliance reports without retaining or logging raw PII. |
| **07** | `07-security-alerts.json` | Webhook (`POST /webhook/security-alert`) | Real-time threat alert router: escalates brute-force lockouts, NoSQL injection attempts, and unauthorized admin actions to the owner and security administrator. |
| **08** | `08-weekly-backup-verification.json` | Weekly Cron (Sunday at 04:00 AM IST) | Executes encrypted MongoDB backup (`AES-256-GCM`), verifies SHA-256 archive checksum, and confirms retention in India region (`ap-south-1` Mumbai). |
| **09** | `09-certin-incident-trigger.json` | Webhook (`POST /webhook/certin-incident`) | Initiates 6-hour statutory reporting countdown under CERT-In Directions 28 April 2022, packages past 180 days of audit logs, and formats Annexure I incident draft for `incident@cert-in.org.in`. |
| **10** | `10-deal-broadcast-runner.json` | Webhook (`POST /webhook/deal-broadcast`) | Broadcasts festive deals to opted-in customers triggered live by the showroom owner from the Admin Portal, with bilingual copy and TRAI TCCCPR 2018 opt-out disclosures. |

#### C. Internal Audit Reporting Endpoint (`apps/api/src/routes/audit.routes.ts`)
* Implemented `POST /api/audit-logs/internal` with HMAC signature validation.
* Allows n8n workflows to safely record completed automation events directly into the immutable `AuditLog` collection.

---

### 2. Verification & Automated Test Results

| Check / Test Suite | Command Executed | Result / Output | Status |
| :--- | :--- | :--- | :--- |
| **JSON Syntax Validation** | Node.js workflow validator | All 10 workflow files parsed with 0 errors | **PASS** |
| **HMAC Signature Generation** | `node automation/n8n/scripts/verify-webhook.js --generate` | Generates 64-character SHA-256 hex string | **PASS** |
| **HMAC Verification Check** | `node automation/n8n/scripts/verify-webhook.js <payload> <sig>` | `✅ VALID SIGNATURE` | **PASS** |
| **API Typecheck** | `npm run typecheck --workspace=apps/api` | `0 errors` | **PASS** |
| **Web Typecheck** | `npm run typecheck --workspace=apps/web` | `0 errors` | **PASS** |
| **Security Unit Tests** | `npm test --workspace=apps/api` | 9 passed (Crypto, NoSQL Sanitizer, Argon2id, TOTP) | **PASS** |
| **Dependency Vulnerabilities** | `npm audit` | `0 vulnerabilities` | **PASS** |

---

### 3. Git History

```bash
commit 40aed19 - feat(phase-1): complete foundation, bilingual i18n, magic ui components, and owner config
commit c758789 - feat(phase-2): complete public showroom frontend, catalog, statutory modals, and dark pattern compliance
commit c0b06e4 - feat(phase-3): complete backend api, admin dashboard, auth mfa, and real-time deals
```

---

### 4. Next Step: Phase 5 (Compliance Documentation, Security Hardening & Prelaunch Audits)
* Create `COMPLIANCE.md`: Full statutory cross-reference mapping against DPDP Act 2023, IT Act 2000, CERT-In 2022, CCPA 2023, IS 19000:2022, and Legal Metrology.
* Create `DATA_MAP.md`: Data inventory detailing data categories, classification, storage location, encryption standard, and retention limits.
* Create `INCIDENT_RESPONSE.md`: 6-hour CERT-In playbook and DPDP breach notification process.
* Create `DARK_PATTERN_AUDIT.md`: Verification against all 13 CCPA 2023 prohibited dark patterns.
* Create `PRELAUNCH_CHECKLIST.md`: Step-by-step owner launch guide.
