# Shiva's Electronics & Home Appliances: Data Flow Map & Personal Data Inventory

**Governing Standard**: Digital Personal Data Protection Act 2023 (DPDP Act) & CERT-In Directions 2022  
**Storage Region**: India Region (`ap-south-1` AWS Mumbai / Self-Hosted in India)  
**Cross-Border Transfers**: NONE (0% cross-border transfer)  

---

## 1. Data Classification Tiers

| Classification | Definition | Examples | Handling Requirements |
| :--- | :--- | :--- | :--- |
| **Confidential / PII** | Direct personal identifiers of customers | Customer Phone Number, Customer Full Name | Field-level AES-256-GCM encryption at rest, never logged in plaintext, 12-month automated TTL. |
| **Restricted** | Internal operational secrets & credentials | Argon2id password hashes, TOTP MFA secrets, JWT secrets, HMAC keys | Encrypted at rest, memory-hard hashing, strict RBAC, never transmitted to browser storage. |
| **Internal** | System activity & operational telemetry | Request IDs, route, status, response timing, hashed IP (`HMAC-SHA256`) | Anonymized or pseudonymized, 180-day automated TTL for CERT-In compliance. |
| **Public** | Information intentionally published for consumers | Product specs, MRP, BEE ratings, BIS numbers, showroom offers, store hours | Publicly cacheable, CDN distributed via Cloudflare. |

---

## 2. Comprehensive Personal Data Inventory

### A. Customer Showroom Inquiries (`Enquiry` Collection)
* **Collected Via**: `EnquiryModal.tsx` on public website
* **Data Fields**:
  * `fullName`: Stored in database for order coordination.
  * `phone`: Encrypted immediately via **AES-256-GCM** (`phoneEncrypted`), never stored in plaintext.
  * `phoneHashed`: Deterministic **HMAC-SHA256** normalized hash of 10-digit phone for duplicate detection without exposing number.
  * `productInterest`: Electronics/appliance category customer is interested in.
  * `consentEnquiry`: Mandatory boolean indicating consent to process inquiry (Section 6 DPDP Act).
  * `consentPromotional`: Optional unbundled boolean indicating consent for festive offers (TRAI TCCCPR 2018).
  * `ipHash`: Anonymized HMAC-SHA256 hash of client IP.
* **Storage Location**: MongoDB (`shivas_electronics` database, India region).
* **Retention Schedule**: 365 Days (12 Months) enforced by MongoDB TTL index (`expireAfterSeconds: 31536000`).
* **Erasure Mechanism**: One-click DPDP Right to Erasure in Admin Portal + Automated Cryptographic Erasure Certificate via n8n Workflow 05.

### B. Appliance Service Requests (`ServiceTicket` Collection)
* **Collected Via**: `ServiceRequestSection.tsx` on public website
* **Data Fields**:
  * `ticketId`: Unique sequential identifier (e.g. `SRV-123456`).
  * `fullName`: Customer contact name.
  * `phoneEncrypted`: Field-encrypted AES-256-GCM phone number.
  * `applianceCategory`: Inverter AC, Refrigerator, TV, Washing Machine, Kitchen Tech.
  * `area`: Residential locality within Bhadravathi (e.g. VISL Colony, Hutha Colony, Old Town).
  * `preferredWindow`: Customer's preferred doorstep technician time.
  * `issueDescription`: Reported defect or maintenance symptom.
  * `status`: `pending` -> `assigned` -> `in_progress` -> `resolved` -> `closed`.
* **Storage Location**: MongoDB, India region.
* **Retention Schedule**: 365 Days (12 Months) post-resolution.

### C. Showroom Administrative Accounts (`User` Collection)
* **Collected Via**: Initial secure seed / setup script.
* **Data Fields**:
  * `username`: Admin username.
  * `passwordHash`: Memory-hard **Argon2id** hash (time cost 3, memory cost 64MB, parallelism 1).
  * `role`: `owner` | `staff`.
  * `totpSecret`: Encrypted RFC 6238 TOTP secret for Authenticator apps.
  * `isMfaEnabled`: Mandatory boolean.
  * `failedLoginAttempts`: Counter for brute-force protection.
  * `lockUntil`: Temporary lockout timestamp after 5 failed attempts.
* **Browser Storage**: **ZERO tokens in browser storage** (`localStorage` / `sessionStorage`). Sessions managed strictly via `httpOnly`, `Secure`, `SameSite=Strict` cookies.

### D. Security Audit Logs (`AuditLog` Collection)
* **Collected Via**: Express API security middleware & Admin controller actions.
* **Data Fields**:
  * `timestamp`: ISO-8601 timestamp synchronized to NIC/NPL NTP.
  * `adminId`: Showroom staff identifier or `n8n_automation_worker`.
  * `action`: High-level verb (e.g. `CREATE_OFFER`, `ERASE_CUSTOMER_DATA`, `TRIGGER_BROADCAST`).
  * `entityType`: Subject collection or subsystem.
  * `entityId`: Unique ID of affected entity.
  * `ipHash`: HMAC-SHA256 hashed IP address (zero raw IP addresses logged).
  * `userAgent`: Sanitized browser or bot client string.
* **Retention Schedule**: **180 Days** enforced by MongoDB TTL index (`expireAfterSeconds: 15552000`) complying with CERT-In 28 April 2022 direction.

---

## 3. Data Flow Diagram

```
[ Customer Browser ]
        |
        | HTTPS (TLS 1.3 via Cloudflare)
        v
[ Express API Gateway ] --- (NoSQL Sanitize + Rate Limit + Zod Validate)
        |
        +---> [ Crypto Engine ] ---> AES-256-GCM Encrypt Phone
        |                                 |
        v                                 v
[ MongoDB (India ap-south-1) ] <----+-----+
        |
        | HMAC-SHA256 Signed Webhook (X-Shivas-Signature)
        v
[ Private n8n Engine ] ---> Alert Showroom Owner WhatsApp (+91 90357 15455)
        |
        v
[ Customer Acknowledgment ] (Bilingual English + Kannada)
```
