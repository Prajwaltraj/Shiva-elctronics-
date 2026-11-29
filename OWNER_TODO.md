# OWNER_TODO: Shiva's Electronics & Home Appliances

This document tracks all business facts, legal records, placeholders, and digital credentials that must be provided or verified by the business owner. In adherence to rule #1 of `AGENTS.md`, **no business facts will ever be invented or assumed**.

---

## 1. Shop Identity & Official Details
- [ ] **Exact Legal Business Name**: (e.g., *Shiva's Electronics & Home Appliances* / *Shiva Electronics*)
- [ ] **Constitution of Business**: (Proprietorship / Partnership / LLP / Pvt Ltd)
- [ ] **Full Postal Address**: 
  - *Public directory found*: Bengaluru - Honnavar Road (B.H. Road), Opposite Kanchana Hotel, Near Railway Station, VISL Area, Bhadravathi, Karnataka – 577301
  - *Owner confirmation*: `{{SHOP_ADDRESS}}`
- [ ] **GSTIN**: `{{SHOP_GSTIN}}` (Mandatory for consumer transparency and footer)
- [ ] **Business Inception Year / Years in Business**: `{{SHOP_ESTABLISHED_YEAR}}`
- [ ] **Working Hours & Days**: (e.g., Mon–Sat 9:30 AM – 9:00 PM, Sun 10:00 AM – 8:00 PM)

---

## 2. Communications & Social Footprint
- [ ] **Primary Customer Phone Number**: `{{SHOP_PHONE}}` (Confirm if +91 90357 15455 is the primary contact)
- [ ] **WhatsApp Business Number**: `{{SHOP_WHATSAPP}}` (For click-to-chat and inquiry notifications)
- [ ] **Official Email Address**: `{{SHOP_EMAIL}}`
- [ ] **Instagram Handle Confirmation**: 
  - *Prompt URL*: `https://www.instagram.com/shivaselectonics/` (Note spelling: `electonics` without the letter 'r').
  - *Owner confirmation needed*: Is the official handle `@shivaselectonics`, `@shivaselectronics`, or another account?
- [ ] **Google Business Profile URL**: Confirm direct GBP review and location deep links.
- [ ] **Official UPI Handle (VPA)**: `{{SHOP_UPI_ID}}` (Crucial for the Beware-of-Fraud advisory page to prevent scam payment redirects).

---

## 3. Legal, Statutory & Compliance Designations
- [ ] **Grievance Officer Designation** (Required under DPDP Act 2023 / Rules 2025 and E-Commerce Rules 2020):
  - Name: `{{GRIEVANCE_OFFICER_NAME}}`
  - Designation: `{{GRIEVANCE_OFFICER_TITLE}}`
  - Direct Email: `{{GRIEVANCE_OFFICER_EMAIL}}`
  - Direct Phone: `{{GRIEVANCE_OFFICER_PHONE}}`
  - Physical Address: `{{GRIEVANCE_OFFICER_ADDRESS}}`
- [ ] **E-Waste Collection / Take-Back Facility**:
  - Authorized recycler / take-back partner details or drop-off point instructions as per E-Waste (Management) Rules 2022: `{{E_WASTE_PARTNER_INFO}}`
- [ ] **Legal Review of Policies**:
  - Review of bilingual Privacy Notice, Terms & Conditions, and Seller Information disclosures by legal counsel / CA.

---

## 4. Product Catalog & Brand Authorizations
- [ ] **Authorized Brand Dealerships**:
  - Which brands is the showroom officially authorized to retail? (e.g., Samsung, LG, Sony, Whirlpool, Haier, Godrej, Voltas, Philips, Bajaj, Prestige, etc.)
  - Provide authorized brand media / vector logos (no unauthorized web scraping allowed).
- [ ] **Initial Product Range & Categories**:
  - Confirm categories: Smart TVs, Refrigerators, Washing Machines, Air Conditioners, Kitchen Appliances, Fans/Coolers, Water Purifiers, Small Appliances.
  - Model numbers, MRP, Energy Star ratings (BEE), and BIS CRS R-numbers where applicable.
- [ ] **Current Promotional Offers & In-Store Schemes**:
  - Festival / seasonal discount terms, valid date ranges (start date and end date), and conditions (no false countdowns or deceptive urgency).

---

## 5. Trust & Social Proof
- [ ] **Customer Testimonials & Reviews**:
  - Supply verified, real customer reviews with date, source, and explicit customer consent (in accordance with IS 19000:2022).
  - No auto-pulling unverified third-party ratings or creating fake star counts.
- [ ] **Store Front & Showroom Photographs**:
  - High-resolution interior and exterior photos owned by the shop.

---

## 6. Infrastructure & Deployment Credentials (Pre-Launch)
- [ ] **Domain Name Registration**: Recommended: `.in` (e.g., `shivaselectronics.in`) + defensive registrations to prevent phishing/clones. Enable registrar lock and 2FA.
- [ ] **Cloudflare Account**: Setup for DNS, edge TLS, WAF, Turnstile, and Bot Management.
- [ ] **Cloud Hosting / VPS (India Region - ap-south-1)**: For Node.js API, MongoDB instance, and self-hosted n8n container.
- [ ] **WhatsApp Cloud API / Provider Account**: (If automated transactional notifications via n8n are activated).
