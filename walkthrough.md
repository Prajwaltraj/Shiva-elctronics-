# Shiva's Electronics & Home Appliances: Engineering Walkthrough

**Project**: Shiva's Electronics & Home Appliances (Bhadravathi, Karnataka)  
**Governing Standard**: `AGENTS.md` (Strict Non-Negotiables & Statutory Framework)  
**Location**: B.H. Road, Opposite Kanchana Hotel, Near Railway Station, VISL Area, Bhadravathi, Karnataka – 577301  
**Primary Calling**: `+91 90357 15455` | **Landline**: `+91 80438 06132`  

---

## UI Polish & Theming Update

**Status**: Completed & Verified  

1. **Fixed Header & Hero Store Name Overlap**:
   - **Root Cause**: On desktop, the store name link wrapped onto 2 lines and overflowed a fixed 64px navbar row upwards into the top crimson announcement banner and downwards into the hero section.
   - **Fix**: Redesigned the brand link with `min-w-0 shrink`, crisp single-line typography (`text-base sm:text-lg xl:text-xl font-extrabold tracking-tight text-primary`), clean flex heights (`min-h-[3.75rem] sm:min-h-[4rem]`), and concise navigation link labels.
   - **Hero Store Identity Eyebrow**: Prominently added the full store branding eyebrow above the rotating headline (`✨ Shiva's Electronics & Home Appliances • Bhadravathi's Authorized Electronics Destination`) with `scroll-mt-28` on `#home` to eliminate scroll jumps.
2. **Day and Night Mode Toggle (`ThemeToggle.tsx`)**:
   - Built a sleek, circular Sun/Moon theme toggle button in the navbar (available on both desktop header and mobile drawer).
   - Instant switching between Day Mode (light) and Night Mode (dark) with smooth 300ms transitions (`transition-colors duration-300`).
   - Persists user selection in `localStorage` with fallback to system `prefers-color-scheme`.
3. **Smooth Seamless Section Blending**:
   - Removed all harsh, abrasive `border-b` dividers across the entire page.
   - Connected sections using soft alternating atmospheric gradient backdrops (`bg-gradient-to-b from-background via-muted/20 to-background dark:via-muted/10`) with subtle ambient color glows (crimson in Hero, amber in Offers, emerald in Service, slate in Reviews).
   - Added horizontal fade masks on the Brands ticker (`[mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]`) and an elegant top highlight glow on the footer.

---

## Phase 3: Backend API, Admin Dashboard & Real-Time Deal Management

**Status**: Completed & Verified  
**Commit**: `c0b06e4`

1. **Express LTS + TypeScript API** (`apps/api`) with Zod boot validation, Helmet CSP, CORS allowlist, and rate limiting.
2. **AES-256-GCM authenticated encryption** for customer phone numbers and deterministic HMAC-SHA256 indexing.
3. **Argon2id password hashing + RFC 6238 TOTP MFA** for admin showroom authentication.
4. **Mongoose strict models** with automated 12-month DPDP TTL index (`Enquiry`) and 180-day CERT-In TTL index (`AuditLog`).
5. **Real-Time Festive Deals Manager** with WhatsApp broadcast webhook trigger for opted-in customers (`POST /api/offers/:id/notify`).
6. **Admin Dashboard UI** (`apps/web/src/components/admin/AdminDashboard.tsx`) with 2-step TOTP MFA, deals manager, stock toggles, customer inbox with DPDP erasure button, service ticket manager, and CERT-In audit log viewer.

---

## Phase 4: n8n Automation Engine & Webhook Integrations

**Status**: Completed & Verified  
**Commit**: `7b2411c`

1. **Cryptographic Signing Bridge (`apps/api/src/utils/webhook.ts`)**:
   * Outgoing webhooks to private n8n instance signed with HMAC-SHA256 (`X-Shivas-Signature`).
   * Timing-safe verification script (`automation/n8n/scripts/verify-webhook.js`).
2. **10 Exportable Production Workflows (`automation/n8n/workflows/`)**:
   * `01-new-enquiry-routing.json`: Showroom owner WhatsApp alert (`+91 90357 15455`) + customer acknowledgment.
   * `02-service-request-ticketing.json`: Technician dispatch by appliance category + 24-48h SLA visit window.
   * `03-offer-expiry-lifecycle.json`: Midnight IST automated retirement of expired showroom offers.
   * `04-consent-review-request.json`: IS 19000:2022 compliant feedback invitation with `STOP` opt-out.
   * `05-dpdp-data-rights.json`: DPDP Data Principal rights executor & cryptographic Erasure Certificate generator.
   * `06-retention-sweeper.json`: Monthly statutory audit of 12-month MongoDB TTL data eviction.
   * `07-security-alerts.json`: Threat escalation for brute-force lockouts and NoSQL injection spikes.
   * `08-weekly-backup-verification.json`: Sunday 04:00 AM IST encrypted MongoDB dump to AWS `ap-south-1` cold tier.
   * `09-certin-incident-trigger.json`: CERT-In 6-hour statutory reporting runbook & Annexure I auto-draft.
   * `10-deal-broadcast-runner.json`: Live festive deal WhatsApp broadcast to explicitly opted-in customers.

---

## Phase 5: Compliance Documentation & Prelaunch Audits

**Status**: Completed & Verified  

1. **`docs/COMPLIANCE.md`**: Statutory cross-reference covering DPDP Act 2023, DPDP Rules 2025, IT Act 2000, CERT-In Directions 28 April 2022, Consumer Protection (E-Commerce) Rules 2020 / 2026 Amendment Rules, CCPA Dark Patterns Guidelines 2023, IS 19000:2022, Legal Metrology Rules 2011, BEE Star-Labelling, BIS CRS, and E-Waste Rules 2022.
2. **`docs/DATA_MAP.md`**: Personal data inventory, AES-256-GCM encryption, HMAC-SHA256 indexing, 0% cross-border transfers, and automated TTL retention rules.
3. **`docs/INCIDENT_RESPONSE.md`**: Step-by-step CERT-In 6-Hour incident playbook, Annexure I draft template for `incident@cert-in.org.in`, emergency contact matrix, and DPDP breach notification process.
4. **`docs/DARK_PATTERN_AUDIT.md`**: Systematic audit against all 13 CCPA 2023 prohibited dark patterns: 100% compliant.
5. **`docs/SECURITY.md`**: STRIDE threat model mitigations, RFC 9116 security.txt configuration, Argon2id parameters, and supply chain controls.
6. **`docs/PRELAUNCH_CHECKLIST.md`**: Actionable checklist for the showroom owner referencing all `{{SHOP_*}}` placeholders prior to public DNS activation.

---

## Phase 6: Staging Docker Deployment Configuration

**Status**: Completed & Verified  

1. **`infra/Dockerfile.web`**: Multi-stage build (Node 20 Alpine builder -> Nginx 1.27 Alpine runner) with frozen npm lockfile and hardened HTTP security headers.
2. **`infra/Dockerfile.api`**: Multi-stage TypeScript build running as non-root user in `Asia/Kolkata` timezone with healthcheck endpoint.
3. **`infra/nginx/nginx.conf`**: Gzip compression, CSP defense-in-depth, immutable 1-year asset caching for `/assets/` and `/fonts/`, RFC 9116 endpoint, and reverse proxy to Express `/api/`.
4. **`infra/docker-compose.yml`**: Unified container orchestration for `web`, `api`, `mongodb` (Mongo 7.0 with volume persistence), and `n8n` (private container bound strictly to `127.0.0.1:5678`).

---

## Comprehensive Verification Matrix

| Check / Verification Category | Command Executed | Result / Evidence | Status |
| :--- | :--- | :--- | :--- |
| **API TypeScript Compilation** | `npm run typecheck --workspace=apps/api` | `0 errors` | **PASS** |
| **Web TypeScript Compilation** | `npm run typecheck --workspace=apps/web` | `0 errors` | **PASS** |
| **Backend Security Unit Tests** | `npm test --workspace=apps/api` | 9 passed (Crypto, NoSQL Sanitizer, Argon2id, TOTP) | **PASS** |
| **Web Production Build** | `npm run build --workspace=apps/web` | `✓ built in 452ms`, bundle **156 KB gzip** (< 200 KB budget) | **PASS** |
| **API Production Build** | `npm run build --workspace=apps/api` | Clean compilation to `apps/api/dist/` | **PASS** |
| **Navbar Overlap & Alignment** | Browser subagent visual inspection | 0 vertical overlap against top flash message, 0 overflow into hero | **PASS** |
| **Day / Night Mode Toggle** | Browser subagent click test | Smooth toggle between light & dark with theme persistence | **PASS** |
| **Section Blending** | Browser subagent audit | All 10 sections blend smoothly via soft vertical gradients | **PASS** |
| **Responsive Viewports** | Browser testing (`1440px`, `1280px`, `624px`) | Zero horizontal clipping or overflowing controls in EN & KN | **PASS** |
| **Pre-Commit Secrets Gate** | Gitleaks hook (`.git/hooks/pre-commit`) | 0 secrets or unencrypted keys committed | **PASS** |
| **NPM Audit Vulnerabilities** | `npm audit` | 0 vulnerabilities (pinned exact versions) | **PASS** |

---

## Complete Git History

```bash
commit 40aed19 - feat(phase-1): complete foundation, bilingual i18n, magic ui components, and owner config
commit c758789 - feat(phase-2): complete public showroom frontend, catalog, statutory modals, and dark pattern compliance
commit c0b06e4 - feat(phase-3): complete backend api, admin dashboard, auth mfa, and real-time deals
commit 7b2411c - feat(phase-4): complete n8n automation engine, 10 workflows, hmac security, and audit hooks
commit 4041c7f - feat(phase-5-6): complete compliance documentation, security playbooks, and docker staging infrastructure
```
