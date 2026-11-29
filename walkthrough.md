# Shiva's Electronics & Home Appliances: Engineering Walkthrough

**Project**: Shiva's Electronics & Home Appliances (Bhadravathi, Karnataka)  
**Governing Standard**: `AGENTS.md` (Strict Non-Negotiables & Statutory Framework)

---

## Phase 3: Backend API, Admin Dashboard & Real-Time Deal Management

**Status**: Completed & Verified  
**Review Gate**: Ready for Phase 4 (n8n Automation Workflows)

### 1. What Changed in Phase 3

#### A. Secure Backend REST API (`apps/api`)
* **Node.js LTS + Express + TypeScript** architecture with modular routes, controllers, middleware, and schemas.
* **Environment Configuration & Boot Validation (`src/config/env.ts`)**:
  * Evaluated and strictly validated using **Zod** at startup.
  * Server refuses to boot if any required key (`JWT_SECRET`, `ENCRYPTION_KEY`, `HASH_SALT`, `MONGODB_URI`, etc.) is missing or malformed.
* **Defense-in-Depth Middleware (`src/middleware/`)**:
  * **Helmet**: Hardened Content Security Policy, frameguard, anti-sniff, and cross-origin resource policies.
  * **CORS**: Strict origin whitelist (only `http://localhost:5173` in development, verified domain in production; no wildcard `*`).
  * **Rate Limiting**: Tiered IP rate limiting (100 req/15min general; 5 req/15min on auth endpoints to prevent brute-force attacks).
  * **NoSQL Injection Sanitization**: Custom recursive sanitizer blocking MongoDB query operators (`$gt`, `$ne`, `$where`, `$regex`, etc.).
  * **Audit Logging Middleware**: Captures administrative actions, request IDs, hashed IPs, timestamps, and resource identifiers (without logging raw PII).

#### B. Cryptography & DPDP Act 2023 Compliance (`src/utils/crypto.ts`)
* **Field-Level Encryption**: AES-256-GCM authenticated encryption with random IVs and integrity auth tags for sensitive customer data (phone numbers).
* **Deterministic Phone Indexing**: HMAC-SHA256 normalization of 10-digit Indian numbers (`+91 90357 15455` -> `9035715455`), enabling exact-match lookup for duplicate prevention without storing raw plaintext phone numbers.
* **Argon2id Hashing**: Password storage using modern memory-hard Argon2id parameters.
* **TOTP Multi-Factor Authentication**: RFC 6238 time-based one-time passwords using `otplib` with QR code provisioning (`qrcode`).

#### C. Strict Mongoose Data Models (`src/models/`)
* **`User`**: Admin credentials, Argon2id hash, encrypted TOTP secret, failed login attempt counters, and automatic lockout duration.
* **`Offer`**: Real-time showroom deals, start and end dates (CCPA dark-pattern prohibition), discount badges, terms, and broadcast notification audit tracking.
* **`Product`**: Electronics catalog, category, MRP, selling price, stock status toggle, BEE star ratings, and BIS CRS registration numbers.
* **`Enquiry`**: Customer showroom inquiries, encrypted phone, hashed phone index, DPDP explicit consent tracking, and **automated 12-month TTL expiry index** (`expireAfterSeconds: 31536000`).
* **`ServiceTicket`**: Appliance repair requests with status lifecycle (`PENDING` -> `ASSIGNED` -> `IN_PROGRESS` -> `RESOLVED` -> `CLOSED`).
* **`AuditLog`**: Immutable administrative activity log with a **180-day automated TTL index** (`expireAfterSeconds: 15552000`) complying with CERT-In 2022 guidelines.

#### D. Real-Time Deal Broadcasting & Admin Features (`src/routes/offer.routes.ts`)
* **Festive Deals Engine**: Showroom owner can create, edit, or delete festive deals live.
* **Real-Time Customer Notification Trigger (`POST /api/offers/:id/notify`)**:
  * Triggers an automated notification broadcast to customers who explicitly opted in during showroom inquiry.
  * Signs payload with HMAC-SHA256 webhook signature for n8n workflow execution.
  * Prevents duplicate broadcasts via `broadcastNotifiedAt` tracking.

#### E. Interactive Admin Dashboard (`apps/web/src/components/admin/AdminDashboard.tsx`)
* **Two-Step Secure Authentication**:
  * Step 1: Admin username and password.
  * Step 2: Time-based One-Time Password (TOTP) from Google Authenticator / Authy.
* **Deals & Festive Offers Tab**:
  * Live offer creation modal (title in EN + KN, discount badge, description, start/end dates, terms).
  * Real-time "Notify Opted-in Customers" trigger with confirmation dialog.
* **Stock Management Tab**:
  * Instant one-click toggle for product availability (`In Stock` vs `Out of Stock`) across all 5 departments.
* **Customer Inquiries Tab**:
  * View incoming customer requests with DPDP consent flags.
  * **DPDP Right to Erasure Button**: Instantly deletes customer inquiry and creates a tamper-proof audit record.
* **Appliance Service Tickets Tab**:
  * Manage repair tickets, technician assignment status, and resolution states.
* **CERT-In Security Audit Log Tab**:
  * Live table of all administrative actions, timestamps, and hashed IP addresses.

---

### 2. Verification & Automated Test Results

| Check / Test Suite | Command Executed | Result / Output | Status |
| :--- | :--- | :--- | :--- |
| **API Typecheck** | `tsc --noEmit --workspace=apps/api` | `0 errors` | **PASS** |
| **Web Typecheck** | `tsc --noEmit --workspace=apps/web` | `0 errors` | **PASS** |
| **Crypto & Tamper Security Tests** | `vitest run src/__tests__/crypto.test.ts` | 5 passed (AES-256-GCM, HMAC, Tamper check) | **PASS** |
| **NoSQL Injection Sanitizer Tests**| `vitest run src/__tests__/mongoSanitize.test.ts` | 2 passed (Recursive `$ne`, `$gt`, `$where` stripped) | **PASS** |
| **Auth & TOTP MFA Security Tests** | `vitest run src/__tests__/authSecurity.test.ts` | 2 passed (Argon2id + TOTP token validation) | **PASS** |
| **API Production Build** | `tsc --workspace=apps/api` | Clean compilation to `apps/api/dist/` | **PASS** |
| **Web Production Build** | `vite build --workspace=apps/web` | `✓ built in 445ms`, bundle ~156 KB gzip (< 200 KB) | **PASS** |
| **Dependency Vulnerabilities** | `npm audit` | `0 vulnerabilities` | **PASS** |

---

### 3. Git History

```bash
commit 40aed19 - feat(phase-1): complete foundation, bilingual i18n, magic ui components, and owner config
commit c758789 - feat(phase-2): complete public showroom frontend, catalog, statutory modals, and dark pattern compliance
```

---

### 4. Next Step: Phase 4 (n8n Automation Workflows & Webhook Integrations)
* 10 exportable, production-ready n8n workflow JSON templates in `/automation/n8n/workflows/`.
* HMAC-SHA256 signature verification on all webhooks.
* Automated customer inquiry routing, WhatsApp notifications, offer broadcast dispatcher, DPDP retention sweeper, and CERT-In 6-hour incident trigger.
