# Shiva's Electronics & Home Appliances: Pre-Launch Production Checklist

**Target Launch Date**: Prior to Major Festive Season 2026 / 2027  
**Showroom Location**: B.H. Road, Opposite Kanchana Hotel, Near Railway Station, VISL Area, Bhadravathi, Karnataka – 577301  
**Primary Contact**: `+91 90357 15455` | Landline: `+91 80438 06132`  

---

## 1. Owner Fact Verification (`OWNER_TODO.md`)

Before taking the website live, replace all template placeholders in `apps/web/src/config/ownerConfig.ts` and `.env`:

- [ ] **Business Legal Identification**:
  - Replace `{{SHOP_GSTIN}}` with verified 15-character GSTIN.
  - Verify official business name: *Shiva's Electronics & Home Appliances*.
- [ ] **Grievance Redressal Designee (DPDP Act 2023 & Consumer Protection Rules)**:
  - Replace `{{GRIEVANCE_OFFICER_NAME}}` with designated staff member name.
  - Replace `{{GRIEVANCE_OFFICER_EMAIL}}` and `{{GRIEVANCE_OFFICER_PHONE}}`.
- [ ] **Showroom Photos & Media Assets**:
  - Replace placeholder image vectors in `apps/web/public/` with authentic showroom photos owned by the proprietor.
  - Ensure zero scraped brand images or unverified manufacturer logos.
- [ ] **E-Waste Recycling Point**:
  - Replace `{{E_WASTE_PARTNER_INFO}}` with authorized recycling partner or showroom take-back collection box details.
- [ ] **Fraud Advisory UPI Handle**:
  - Replace `{{SHOP_UPI_ID}}` with the authentic showroom in-store QR VPA to protect customers against scam impersonation.

---

## 2. Infrastructure & Environment Configuration

- [ ] **Domain & DNS Setup**:
  - Point domain (`shivaselectronics.in`) to Cloudflare DNS.
  - Enable **Cloudflare Full (Strict) SSL/TLS Mode**.
  - Configure **Cloudflare WAF** rate limits and bot fight mode.
- [ ] **Server Deployment (India Region ap-south-1)**:
  - Provision AWS EC2 / Lightsail instance in Mumbai (`ap-south-1`).
  - Deploy `docker-compose.yml` (Web, API, MongoDB, n8n).
- [ ] **Environment Secrets Generation**:
  - Generate 32-byte (64 hex characters) `FIELD_ENCRYPTION_KEY` using `crypto.randomBytes(32).toString('hex')`.
  - Generate cryptographically secure `JWT_SECRET`, `SESSION_SECRET`, and `COOKIE_SECRET`.
  - Set `N8N_WEBHOOK_SECRET` matching both API `.env` and n8n environment.
  - Set `NODE_ENV=production`.
- [ ] **Time Synchronization (CERT-In Mandate)**:
  - Verify server NTP is synchronized to National Physical Laboratory (NPL) / National Informatics Centre (NIC) India NTP pools (`time.nplindia.org` / `pool.ntp.org`).

---

## 3. Database & Security Verification

- [ ] **Seed Admin User**:
  - Run initial admin provisioning with memory-hard Argon2id password.
  - Scan QR code into Google Authenticator / Authy to activate mandatory TOTP MFA.
- [ ] **Verify TTL Indexes in MongoDB**:
  - Confirm `expiresAt` TTL index on `enquiries` collection (31536000 seconds = 365 days).
  - Confirm `timestamp` TTL index on `auditlogs` collection (15552000 seconds = 180 days).
- [ ] **Confirm Zero Plaintext Customer Numbers**:
  - Check sample document in MongoDB to confirm `phoneEncrypted` contains AES-256-GCM ciphertext + IV + authTag.

---

## 4. Front-End & Mobile Verification (Low-End Android on 4G)

- [ ] **Bundle Size Budget**:
  - Run `npm run build --workspace=apps/web`.
  - Verify total initial JavaScript bundle is < 200 KB gzip (currently ~156 KB gzip).
- [ ] **Reduced Motion Verification**:
  - Enable `prefers-reduced-motion` in browser developer settings.
  - Confirm animations gently fade in without disorienting movement.
- [ ] **Bilingual Language Toggle**:
  - Click English / Kannada toggle in navbar.
  - Confirm instant transition between languages using self-hosted `Noto Sans Kannada`.
- [ ] **CCPA Dark Pattern Verification**:
  - Review all active offer cards.
  - Confirm start and end dates are clearly visible with zero false countdown tickers.

---

## 5. Go-Live Sign-Off

| Check | Responsible Party | Verification Sign-Off |
| :--- | :--- | :--- |
| **Statutory DPDP & Metrology Compliance** | Legal Advisor / Lead Engineer | [ ] APPROVED |
| **Application Security & MFA** | Security Lead | [ ] APPROVED |
| **Owner Fact Verification** | Showroom Owner | [ ] APPROVED |
| **Hosting & Cloudflare Configuration** | DevOps / Full-Stack Engineer | [ ] APPROVED |
