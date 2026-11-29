# Shiva's Electronics & Home Appliances: Statutory Compliance & Legal Framework

**Entity**: Shiva's Electronics & Home Appliances  
**Location**: B.H. Road, Opposite Kanchana Hotel, Near Railway Station, VISL Area, Bhadravathi, Karnataka – 577301  
**Governing Standard**: `AGENTS.md` (Strict Non-Negotiables & Statutory Anchors)  
**Last Updated**: 2026-11-29  

---

## 1. Statutory Compliance Matrix

| Statute / Regulation | Authority / Ministry | Enforceability / Effective Date | Architectural & Engineering Control in Codebase |
| :--- | :--- | :--- | :--- |
| **Digital Personal Data Protection Act 2023 (DPDP Act) & DPDP Rules 2025** | Data Protection Board of India (MeitY) | Enacted Aug 2023; core obligations enforceable from 13 May 2027 (built-in from day one) | * Notice & Consent (Sec 5 & 6): Bilingual notice before data collection, unbundled unticked checkboxes in `EnquiryModal.tsx` and `ServiceRequestSection.tsx`.<br>* Purpose Limitation (Sec 7): Data used strictly for customer inquiry callback or service scheduling.<br>* Reasonable Security Safeguards (Sec 8(5)): AES-256-GCM authenticated encryption for phone numbers, HMAC-SHA256 indexing in `apps/api/src/utils/crypto.ts`.<br>* Retention Limits & Erasure (Sec 8(7) & 12(3)): MongoDB TTL index auto-deletes records after 365 days (`expireAfterSeconds: 31536000`), manual Right to Erasure in admin dashboard with cryptographic Erasure Certificate in n8n workflow 05.<br>* Children's Data (Sec 9): Clear age disclosure prohibiting processing data of minors under 18.<br>* Grievance Redressal (Sec 13): Designated Grievance Officer placeholder, contact channel, and 30-day resolution timeline. |
| **Information Technology Act 2000 & SPDI Rules 2011** | MeitY | In force (ss. 43, 43A, 66, 66C, 66D, 72A, 79) | Password hashing with memory-hard Argon2id, RFC 6238 TOTP MFA, httpOnly SameSite=Strict cookies, HTTPS-only transport, Helmet HTTP security headers. |
| **CERT-In Directions of 28 April 2022** | Indian Computer Emergency Response Team (CERT-In) | In force (Ref: No. 20(3)/2022-CERT-In) | * 6-Hour Reporting Window: Automated incident workflow (`automation/n8n/workflows/09-certin-incident-trigger.json`) generating Annexure I reporting template for `incident@cert-in.org.in`.<br>* 180-Day ICT Log Retention: Immutable `AuditLog` collection with 180-day TTL index (`expireAfterSeconds: 15552000`) preserved within India.<br>* NTP Clock Synchronization: Synchronized to National Physical Laboratory (NPL) / National Informatics Centre (NIC) India time servers. |
| **Consumer Protection Act 2019 & Consumer Protection (E-Commerce) Rules 2020 (as amended by 2026 Amendment Rules)** | Central Consumer Protection Authority (CCPA) | In force; 2026 Amendment Rules effective 1 Jan 2027 | Mandatory seller transparency disclosures in `LegalDocumentModal.tsx`: Legal entity name, registered physical showroom address, customer support numbers (`+91 90357 15455`, `+91 80438 06132`), GSTIN placeholder, Grievance Officer details. |
| **CCPA Dark Patterns Guidelines 2023** | CCPA / Department of Consumer Affairs | In force (Nov 2023) | Complete prohibition of all 13 dark patterns (audited in `docs/DARK_PATTERN_AUDIT.md`): NO false countdown timers, NO artificial stock scarcity, NO forced opt-ins, NO pre-ticked checkboxes, transparent offer end dates. |
| **IS 19000:2022 Online Consumer Reviews Standard** | Bureau of Indian Standards (BIS) | In force (Nov 2022) | Authentic customer feedback in `ReviewsSection.tsx`: All reviews tagged with verified showroom purchase indicators, review submission dates, locality (Old Town, VISL Colony, Hutha Colony), zero fabricated or paid reviews. |
| **Legal Metrology (Packaged Commodities) Rules 2011** | Department of Consumer Affairs | In force | Every product displayed in catalog (`apps/web/src/data/products.ts`) explicitly states Maximum Retail Price (MRP) inclusive of all taxes, unit of sale, and product model name. |
| **BEE Star-Labelling Regulations** | Bureau of Energy Efficiency (Ministry of Power) | In force | Certified energy efficiency ratings (1 to 5 Stars) displayed for heavy power appliances (Air Conditioners, Refrigerators, Washing Machines). |
| **BIS Compulsory Registration Scheme (CRS)** | Bureau of Indian Standards (MeitY) | In force | CRS Registration R-numbers (e.g. `R-41000000` series) displayed on all electronics cards where applicable. |
| **E-Waste (Management) Rules 2022** | Ministry of Environment, Forest & Climate Change | In force | Dedicated E-Waste Take-Back & Recycling policy published in `LegalDocumentModal.tsx` guiding customers on safe disposal of old electronic items. |
| **TRAI TCCCPR 2018 & WhatsApp Commercial Policy** | Telecom Regulatory Authority of India (TRAI) | In force | Explicit, unbundled opt-in required before dispatching any promotional deal notifications. Clear opt-out mechanism (`Reply STOP`) included in all outgoing broadcasts. |
| **Rights of Persons with Disabilities Act 2016 & GIGW 3.0** | Ministry of Social Justice & Empowerment | In force | WCAG 2.2 AA target: Semantic HTML5, ARIA labels on all modal controls and icons, keyboard navigation, high color contrast (> 4.5:1), and full `prefers-reduced-motion` compliance. |

---

## 2. Statutory Entity & Grievance Information

In accordance with Section 13 of the DPDP Act 2023 and the Consumer Protection (E-Commerce) Rules:

* **Showroom Name**: Shiva's Electronics & Home Appliances
* **Showroom Address**: B.H. Road, Opposite Kanchana Hotel, Near Railway Station, VISL Area, Bhadravathi, Karnataka – 577301, India
* **Primary Phone**: `+91 90357 15455`
* **Landline Phone**: `+91 80438 06132`
* **Designated Grievance Officer**: `{{GRIEVANCE_OFFICER_NAME}}`
* **Grievance Email**: `{{GRIEVANCE_OFFICER_EMAIL}}`
* **Grievance Resolution Window**: Within 30 days of receipt of grievance.
* **Appellate Authority**: Data Protection Board of India / District Consumer Disputes Redressal Commission (DCDRC) Shimoga.
