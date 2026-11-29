# Implementation Plan: Shiva's Electronics & Home Appliances

**Target Website**: Production-Ready, Highly Animated, DPDP-Compliant Website  
**Location**: B.H. Road, Bhadravathi, Shivamogga District, Karnataka, India  
**Document Status**: Phase 0 — Research & Architecture Proposal (Awaiting Owner/Client Approval)  
**Governing Standard**: `AGENTS.md` (Strict Non-Negotiables & Indian Statutory Framework)

---

## 1. Executive Summary & Business Objectives

Shiva's Electronics & Home Appliances is a prominent brick-and-mortar retail showroom on Bengaluru-Honnavar Road (B.H. Road) in Bhadravathi, Karnataka. 

### Core Goals:
1. **Drive Local Showroom Walk-Ins**: Guide high-intent local shoppers in Bhadravathi and Shivamogga district directly to the physical showroom.
2. **Frictionless Phone & WhatsApp Enquiries**: Enable instant, transparent communication via prefilled WhatsApp click-to-chat and inquiry forms.
3. **Service & Installation Bookings**: Streamline after-sales requests (TV wall-mounting, AC servicing, appliance repairs) with ticketing.
4. **Trust, Authenticity & Fraud Prevention**: Position the shop as a reputable, authorized dealer while proactively insulating local consumers against common online payment frauds and impersonation scams.
5. **Phase 1 Boundary**: **Zero online transactions, zero payment gateways, zero customer login accounts**. All transactions occur in-store. The data model is architected cleanly for a future Phase 2 checkout.

---

## 2. Magic UI Component Shortlist & Section Mapping

Magic UI components will be installed using the official shadcn CLI registry method (`pnpm dlx shadcn@latest add @magicui/<component-name>`). 

To guarantee 60fps performance on budget 4G Android devices (4 GB RAM) and satisfy WCAG 2.2 AA:
- Every animation is wrapped in a `prefers-reduced-motion` check.
- Canvas/heavy GPU effects are strictly capped at **maximum 1 heavy effect per viewport** and lazy-loaded via `React.lazy` and `IntersectionObserver`.
- Total initial gzipped JavaScript bundle is budgeted strictly under **200 KB**.

| Section | Magic UI Component | Registry Installation Command | Visual Purpose & Implementation Detail | Mobile & Performance Safeguard |
| :--- | :--- | :--- | :--- | :--- |
| **Hero** | `MorphingText` / `WordRotate` | `pnpm dlx shadcn@latest add @magicui/morphing-text` | Dynamically highlights product pillars: *"Smart TVs"*, *"Cooling Tech"*, *"Home Comfort"*. | Fallbacks to static headline text if `prefers-reduced-motion` is active. |
| **Hero CTAs** | `ShimmerButton` / `InteractiveHoverButton` | `pnpm dlx shadcn@latest add @magicui/shimmer-button` | Primary CTA: *"Visit Showroom"* & *"Enquire on WhatsApp"*. Eye-catching shimmering border. | CSS-only shimmer on mobile; zero heavy JS animation loop. |
| **Hero Background** | `RetroGrid` or `Particles` | `pnpm dlx shadcn@latest add @magicui/retro-grid` | Subtle ambient background evoking modern technology. | Lazy-loaded; completely disabled on mobile viewports (<768px) and low-battery/reduced-motion modes. |
| **Categories** | `BentoGrid` + `MagicCard` | `pnpm dlx shadcn@latest add @magicui/bento-grid @magicui/magic-card` | Showcase core appliance departments (TVs, Refrigerators, ACs, Washing Machines, Kitchen Tech). Cursor-following spotlight. | Mouse spotlight active only on pointer-fine desktop devices; touch devices receive clean CSS elevation cards. |
| **Card Accents** | `BorderBeam` | `pnpm dlx shadcn@latest add @magicui/border-beam` | Animated light ray traveling around featured seasonal appliances or hero offers. | Max 1 active BorderBeam visible per viewport; GPU-accelerated CSS path. |
| **Brands Strip** | `Marquee` | `pnpm dlx shadcn@latest add @magicui/marquee` | Infinite, silky scroll of verified brand logos (Samsung, LG, Sony, Whirlpool, etc.). | Hardware-accelerated CSS translate; auto-pauses on hover and keyboard `:focus-visible`. |
| **Store Offers** | `AnimatedList` | `pnpm dlx shadcn@latest add @magicui/animated-list` | Staggered entrance for live festival/exchange offers with explicit validity dates. | Reduced-motion renders all offers simultaneously without stagger. |
| **Trust Metrics** | `NumberTicker` | `pnpm dlx shadcn@latest add @magicui/number-ticker` | Smooth counter for verified showroom figures (Years in Business, Verified Products, Square Footage). | Triggers strictly once upon entering viewport; skipped if reduced-motion preferred. |
| **Quick Action Bar** | `Dock` | `pnpm dlx shadcn@latest add @magicui/dock` | Floating quick-dial bar (Call, WhatsApp, Maps Directions, Grievance Officer). | Positioned at desktop bottom; transitions to a standard native accessible sticky bottom bar on mobile screens. |
| **Page Chrome** | `ScrollProgress` | `pnpm dlx shadcn@latest add @magicui/scroll-progress` | Thin top progress bar indicating scroll depth across long catalog/policy pages. | Minimal CPU footprint, transform-based. |
| **Section Reveals** | `BlurFade` | `pnpm dlx shadcn@latest add @magicui/blur-fade` | Elegant scroll-triggered blur and fade-in for product grids and text sections. | Threshold-based; instant display without blur when reduced motion is detected. |
| **Badges & Highlights** | `AnimatedGradientText` | `pnpm dlx shadcn@latest add @magicui/animated-gradient-text` | Subtle gradient shimmer on badges like *"Festival Offers Live"*, *"Authorized Dealer"*. | Pure CSS background clip with low CPU overhead. |

---

## 3. High-Level System Architecture

```mermaid
flowchart TD
    subgraph Client ["Client Devices (Mobile 4G & Desktop)"]
        Browser["React 18/19 + Vite (Bilingual EN/KN)\nTailwind CSS + Magic UI + Motion\nSelf-hosted Noto Sans Kannada"]
    end

    subgraph Edge ["Cloudflare Edge & Security Layer (India POPs)"]
        CF_WAF["Cloudflare WAF & Managed Rules\nBot Fight Mode + Rate Limiting"]
        CF_TLS["Edge TLS 1.2+ / HSTS Preload\nDNSSEC + CAA + DMARC p=reject"]
        CF_Turnstile["Cloudflare Turnstile (Spam/Bot Gate)"]
    end

    subgraph AppServer ["Application Server (AWS ap-south-1 Mumbai / India VPS)"]
        ReverseProxy["Nginx / Caddy Reverse Proxy\n(Strict CSP Nonce, Security Headers)"]
        
        subgraph APIService ["Node.js LTS + Express API"]
            Middleware["Helmet + Zod Validation\nRate Limiter (IP + Phone)\nMongo Sanitize + Audit Logger"]
            AuthModule["Admin Auth (Argon2id + TOTP MFA)\nhttpOnly Secure SameSite=Strict Cookies"]
            Controller["Enquiry / Service / Product / Offer Handlers"]
            Encryption["Field-Level Encryption (AES-256-GCM)\nfor Customer Phone Numbers"]
        end
        
        subgraph Automation ["Private Internal Docker Network"]
            n8n["Self-Hosted n8n (Private Subnet / Zero-Trust)\nHMAC-SHA256 Webhook Verification\nPruned Execution History (No PII Retention)"]
        end
    end

    subgraph DataStorage ["Data & Notification Layer (India Region)"]
        MongoDB[("MongoDB Atlas (ap-south-1)\nMongoose Strict Schemas\nEncrypted at Rest + TTL Indexes")]
        AuditLogs[("Security Audit Logs\n180-Day Retention (CERT-In Aligned)")]
        ExternalNotif["Owner WhatsApp / Telegram Notifications\n(Explicit Opt-in Channels Only)"]
    end

    Browser -->|HTTPS / Turnstile Token| CF_WAF
    CF_WAF --> CF_TLS
    CF_TLS --> ReverseProxy
    ReverseProxy --> Middleware
    Middleware --> AuthModule
    Middleware --> Controller
    Controller --> Encryption
    Encryption --> MongoDB
    Controller --> AuditLogs
    Controller -->|HMAC-Signed Webhook| n8n
    n8n --> ExternalNotif
```

### Architecture Highlights:
- **Monorepo Structure**:
  - `/apps/web`: Frontend application (Vite, React, Tailwind, Magic UI, i18next).
  - `/apps/api`: Backend application (Node.js, Express, TypeScript, Zod, Mongoose).
  - `/automation/n8n`: Exported n8n workflow definitions (JSON) + runner configuration.
  - `/infra`: Docker Compose, Nginx reverse proxy configurations, Cloudflare Terraform/scripts.
  - `/docs`: Full compliance register, threat model, runbooks, and audit trails.
- **Frontend Delivery**: Static SPA with route-level chunking. Zero client-side storage of authentication tokens.
- **Backend API**: Stateless REST API. All inputs validated strictly via Zod schemas. NoSQL operators stripped before database queries.
- **Data Residency**: 100% of data at rest and in transit remains strictly within Indian borders (AWS `ap-south-1` Mumbai / Indian data centers). Clocks synchronized with National Physical Laboratory (NPL) / National Informatics Centre (NIC) NTP servers.

---

## 4. Threat Model (STRIDE Methodology)

| Threat Category | Specific Threat Scenario | Mitigation Strategy & Technical Controls | Verification Method |
| :--- | :--- | :--- | :--- |
| **Spoofing** | **Look-alike domain phishing / fake UPI payment scams** exploiting shop reputation. | Publish a prominent **Beware-of-Fraud** page displaying the official UPI ID, phone numbers, and warning: *"We never ask for advance payments or OTPs via links"*. Enforce DNSSEC, CAA, SPF, DKIM, and DMARC (`p=reject`). | DMARC analyzer check; manual red-team domain audit. |
| **Spoofing** | **Admin credential stuffing / brute force**. | Enforce Argon2id password hashing, mandatory TOTP MFA, rate limiting (5 attempts/15 min with exponential backoff), and no user enumeration on errors. | Automated brute-force test script (Phase 3). |
| **Spoofing** | **Forged webhooks to internal n8n automation**. | All API-to-n8n webhooks signed with `HMAC-SHA256` payload signatures including timestamp headers and nonce replay cache. | Replay & signature forgery regression test. |
| **Tampering** | **NoSQL Operator Injection** (`$ne`, `$gt`, `$where`) in search/filter or inquiry forms. | Strict Zod validation rejecting non-primitive keys; Mongoose schemas configured with `strict: 'throw'`; `express-mongo-sanitize` middleware. | Injection unit tests with malicious payloads (`{"$gt": ""}`). |
| **Tampering** | **Stored XSS** via product specifications or owner inquiry inbox. | Strict Content Security Policy (CSP) with nonces, `object-src 'none'`, `base-uri 'self'`, DOMPurify sanitization on rich inputs. | OWASP ZAP baseline scan + XSS fuzzing. |
| **Tampering** | **Unauthorized Price / Offer tampering**. | Role-Based Access Control (RBAC: `owner` vs `staff`); immutable audit logging of every price/offer modification with diffs. | Role permission matrix tests; audit log checks. |
| **Repudiation** | **Disputed DPDP Consent or Privacy Requests**. | Immutable `ConsentRecord` collection storing timestamp, notice version hash, specific purpose IDs, and salted/hashed IP. | Consent audit trail integration test. |
| **Repudiation** | **Unlogged administrative actions**. | Structured JSON security logs capturing admin ID, route, timestamp, and action payload diffs. Logs retained for 180 days in India. | Log generation & retention verification test. |
| **Information Disclosure** | **Leakage of customer phone numbers / inquiry records**. | Field-level encryption (AES-256-GCM) for phone numbers in MongoDB; database isolated in private VPC; zero PII logged in server stdout. | DB dump inspection test verifying ciphertext. |
| **Information Disclosure** | **Exposure of n8n editor or internal workflow graphs**. | n8n deployed on a private Docker bridge network accessible only via Cloudflare Zero Trust / local SSH tunnel. Never bound to `0.0.0.0:5678`. | External port scan verification (Nmap). |
| **Denial of Service** | **Lead-form spam / SMS-pumping abuse**. | Cloudflare Turnstile CAPTCHA alternative on submission forms; hidden honeypot fields; tiered rate limiting (max 3 submissions per IP/phone per hour). **No OTP SMS in Phase 1**. | Automated flood test script. |
| **Denial of Service** | **Low-end Android phone freeze due to heavy visual effects**. | `prefers-reduced-motion` media query fallback; strict limit of 1 canvas/heavy effect per viewport; dynamic unmounting of offscreen canvas. | Playwright mobile emulation test on low CPU throttle. |
| **Elevation of Privilege** | **Insecure Direct Object Reference (IDOR) on admin routes**. | Server-side ownership and role checks on all `/api/admin/*` endpoints; no client-trust authorization. | IDOR penetration test switching entity IDs across sessions. |

---

## 5. Indian Statutory & Legal Compliance Matrix

| Law / Regulation | Statutory Requirement | Implementation in Architecture & Code | Verification & Status |
| :--- | :--- | :--- | :--- |
| **DPDP Act 2023 & Rules 2025** | Itemised, clear notice before personal data collection (Sec. 5). | Plain-language bilingual (English + Kannada) notice displayed directly above inquiry/service form submit buttons. | Static text audit; bilingual verification. |
| **DPDP Act 2023 & Rules 2025** | Specific, informed, unticked consent (Sec. 6). | Distinct, unbundled, unticked checkboxes: (1) Mandatory: Process this specific enquiry, (2) Optional: Receive WhatsApp updates. Recorded with timestamp & hashed IP. | UI state & DB record tests (no pre-checked boxes). |
| **DPDP Act 2023 & Rules 2025** | Data Minimisation & Children's Data Protection (Sec. 6 & Sec. 9). | Forms collect only Name + Phone Number (+ optional short note). Explicit disclosure: *"Site and showroom services are intended for adults 18+"*. Zero tracking cookies. | Schema inspection; third-party script audit. |
| **DPDP Act 2023 & Rules 2025** | Storage Limitation & Automated Erasure (Sec. 8). | Inquiries auto-expire after 12 months using MongoDB TTL indexes and an automated n8n nightly sweeper. One-click erasure admin tool for user requests. | TTL index verification & simulated sweep test. |
| **DPDP Act 2023 & Rules 2025** | Grievance Redressal Mechanism (Sec. 8). | Dedicated Grievance Officer details published in footer and `/grievance` page with name, email, phone, and 30-day resolution timeline. | Page route verification (`/grievance`). |
| **CERT-In Directions (28 Apr 2022)** | Incident reporting within 6 hours & 180-day ICT log retention. | Documented `INCIDENT_RESPONSE.md` runbook with CERT-In 6-hour reporting templates; centralized logging retaining encrypted logs for 180 days; NTP sync to NPL/NIC. | Runbook rehearsal; log format & NTP check. |
| **Consumer Protection (E-Commerce) Rules 2020 / 2026** | Clear Seller Information & Transparency. | Comprehensive Seller Information page: Legal Entity Name, Physical Address, GSTIN, Customer Care Number, Working Hours, Return/Exchange terms. | Route verification (`/seller-info`). |
| **CCPA Dark Patterns Guidelines 2023** | Prohibition of all 13 recognized Dark Patterns. | Zero artificial countdown timers, zero fake scarcity (*"only 2 left"*), zero confirm-shaming, zero disguised ads, zero pre-ticked add-ons. Documented in `DARK_PATTERN_AUDIT.md`. | Automated crawler & manual audit checklist. |
| **Legal Metrology (Packaged Commodities) Rules 2011** | Transparent MRP and product disclosures. | Product detail cards display Maximum Retail Price (MRP) inclusive of all taxes; genuine model codes and manufacturer details. | Schema & UI validation. |
| **BIS CRS & BEE Star Labelling** | Accurate energy and safety marks. | Energy star ratings (1–5 Star) and BIS Registration numbers (R-numbers) displayed strictly where confirmed by manufacturer label. | Product catalog review. |
| **E-Waste (Management) Rules 2022** | Take-back and recycling channel disclosures. | Dedicated E-Waste advisory section detailing safe disposal and authorized take-back channels in Bhadravathi. | Content audit on `/e-waste`. |
| **RPwD Act 2016 / GIGW 3.0** | Web Accessibility for Persons with Disabilities. | WCAG 2.2 Level AA compliance: keyboard navigation, ARIA live regions, 4.5:1 text contrast, responsive focus rings, full screen-reader support. | Automated `axe-core` & Lighthouse a11y score >= 95. |

---

## 6. Public Footprint Findings & Unconfirmed Facts

### Extracted Footprint:
- **Shop Trade Name**: Shiva's Electronics & Home Appliances (also listed as *Shiva Electronics*).
- **Physical Location**: Bengaluru - Honnavar Road (B.H. Road), Opposite Kanchana Hotel, Near Railway Station, VISL Area, Bhadravathi, Karnataka – 577301.
- **Directory Contact Numbers**: +91 90357 15455, +91 80438 06132.
- **Product Range Observed**: Smart LED TVs, Refrigerators (single/double door), Washing Machines (top/front load), Touchscreen Mobile Phones, Kitchen Appliances (Mixer grinders, induction cooktops, pressure cookers), Water Purifiers, Fans & Air Coolers.

### Critical Facts That Cannot Be Guessed (Placed in `OWNER_TODO.md`):
1. **Instagram Handle Typo Alert**: The prompt provided `https://www.instagram.com/shivaselectonics/` (spelled `selectonics` without the letter 'r'). Does the showroom operate under `@shivaselectonics` or `@shivaselectronics`?
2. **Official GSTIN**: Required for footer statutory disclosure and consumer trust.
3. **Primary WhatsApp & Calling Number**: Need confirmation whether +91 90357 15455 is the active WhatsApp Business number.
4. **Official UPI ID (VPA)**: Essential for the *Beware-of-Fraud* page (e.g., `shivas@upi`).
5. **Authorized Dealership Portfolio**: Explicit list of brands with authorized dealership status (e.g., Samsung, LG, Sony, Whirlpool, Haier, Godrej, Philips, Bajaj).
6. **Named Grievance Officer**: Full name, official email, and phone number of the designated grievance contact.
7. **E-Waste Recycler / Collection Point**: Partner facility or municipal drop-off location in Bhadravathi.

---

## 7. Questions for the Showroom Owner

1. **Brand Identity & Spelling**:
   - What is the exact registered legal business name on your GST certificate?
   - What is your preferred public display name on the website header (*"Shiva's Electronics & Home Appliances"* vs *"Shiva Electronics"* vs Kannada equivalent *"ಶಿವ'ಸ್ ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್"* )?
2. **Contact & WhatsApp Routing**:
   - Which mobile number should receive incoming customer calls?
   - Which number is connected to WhatsApp Business for click-to-chat?
   - Do you want customer inquiries forwarded to your WhatsApp, an email inbox, or both?
3. **Showroom Hours & Landmark**:
   - What are your daily showroom timings (e.g., Monday through Sunday)?
   - Are there specific weekly holidays?
4. **Product Catalog Priorities**:
   - Which 4 to 6 appliance categories represent your biggest showroom sellers (e.g., Smart TVs, Double Door Refrigerators, Inverter ACs)?
   - Which specific brands are you an authorized retailer for?
5. **Offers & In-Store Schemes**:
   - Do you have any active exchange offers, festive deals, or zero-down-payment EMI schemes (Bajaj Finserv, HDB, TVS Credit) that you would like featured?
6. **Showroom Visuals**:
   - Can you provide 3 to 5 real photos of the showroom front, interior displays, and staff for the About page?
7. **Grievance Officer Designation**:
   - Who should be listed as the Grievance Officer under Indian DPDP and E-Commerce rules (typically the proprietor or a senior manager)?

---

## 8. Phased Development Roadmap

- [ ] **Phase 0: Research & Architecture Approval** *(Current Step)*
  - Component shortlist, STRIDE threat model, statutory compliance matrix, `AGENTS.md` and `OWNER_TODO.md` creation.
  - **Gate**: Owner / Client approval of `implementation_plan.md`.
- [ ] **Phase 1: Foundation & Monorepo Setup**
  - Setup monorepo (`/apps/web`, `/apps/api`, `/automation/n8n`, `/infra`, `/docs`).
  - Vite + React + TypeScript + Tailwind CSS + shadcn/ui.
  - Self-host Noto Sans Kannada font.
  - Bilingual i18n setup (English + Kannada).
  - Setup Magic UI components via shadcn CLI.
  - Pre-commit secret scanning (gitleaks) and CI workflows.
  - Verification: `walkthrough.md`.
- [ ] **Phase 2: Public Showroom Frontend**
  - Hero with `MorphingText` / `AuroraText` + `ShimmerButton` + subtle lazy `RetroGrid`.
  - Categories Bento Grid with `MagicCard` & `BorderBeam`.
  - Brands Marquee (accessible, pause on hover/focus).
  - Offers section with `AnimatedList` (start/end dates enforced).
  - Trust metrics with `NumberTicker`.
  - Floating `Dock` quick actions (Call, WhatsApp, Maps, Directions).
  - Enquiry & Service booking forms with Turnstile, honeypot, and bilingual DPDP notice.
  - Beware-of-Fraud, Seller Info, Privacy Policy, Terms, and Grievance pages.
  - Performance budgets: JS bundle < 200 KB gzip, LCP < 2.5s, WCAG 2.2 AA.
  - Verification: `walkthrough.md` + Lighthouse audit.
- [ ] **Phase 3: Backend API, Admin Panel & Security Baseline**
  - Node.js LTS + Express + TypeScript with Zod validation.
  - Helmet CSP (nonce-based), CORS allow-list, rate-limiting (IP & phone).
  - Admin auth with Argon2id, TOTP MFA, httpOnly SameSite=Strict cookies.
  - MongoDB strict schemas with field-level encryption for phone numbers.
  - Admin dashboard: Product CRUD, Offer CRUD, Inquiry/Service ticket inbox, Audit logs.
  - Verification: `walkthrough.md` + security unit/integration tests.
- [ ] **Phase 4: n8n Automation Workflows**
  - Self-hosted n8n container in private Docker network.
  - 10 HMAC-signed workflows (Inquiry routing, Service tickets, Offer lifecycle, Review moderation, DPDP erasure, Retention sweeper, Security alerts, Backup verification, CERT-In runbook, Social publishing).
  - Verification: `walkthrough.md` + webhook forgery tests.
- [ ] **Phase 5: Security Hardening, Red-Teaming & Pre-Launch Audits**
  - SAST (Semgrep), DAST (OWASP ZAP baseline), gitleaks, Trivy container scan.
  - Dark pattern audit against all 13 CCPA banned patterns.
  - Playwright E2E tests (mobile viewports + `prefers-reduced-motion`).
  - Fill `PRELAUNCH_CHECKLIST.md` with test evidence.
  - Verification: `walkthrough.md`.
- [ ] **Phase 6: Staging Deployment & Owner Handoff**
  - Deploy to staging on AWS ap-south-1 / India VPS with Cloudflare proxy.
  - Owner training walkthrough & review.
