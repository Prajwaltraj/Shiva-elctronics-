# Shiva's Electronics & Home Appliances: CCPA Dark Patterns Audit

**Governing Regulation**: Guidelines for Prevention and Regulation of Dark Patterns, 2023  
**Issued by**: Central Consumer Protection Authority (CCPA), Ministry of Consumer Affairs, Food & Public Distribution, Government of India (Notification No. J-25/57/2022-CCPA dated 30 November 2023)  
**Standard**: Strict Zero Dark Pattern Architecture (`AGENTS.md`)  
**Audit Status**: 100% COMPLIANT (All 13 Prohibited Patterns Absent)  

---

## 1. Audit Summary Matrix: 13 Prohibited Dark Patterns

| # | Dark Pattern Name (CCPA 2023) | CCPA Definition & Prohibited Conduct | Audit Finding in Shiva's Electronics Codebase | Verification Status |
| :---: | :--- | :--- | :--- | :---: |
| **01** | **False Urgency** | Creating false sense of urgency or scarcity to mislead consumers into immediate purchases (e.g., fake countdown timers, artificial "only 2 left" badges). | **COMPLIANT**: `OffersSection.tsx` displays exact start date (`2026-01-01`) and end date (`2026-12-31`). NO countdown timers, NO ticking clocks, NO fake urgency animations exist in the entire codebase. | **PASS** |
| **02** | **Basket Sneaking** | Inclusion of additional items or services (e.g. warranty packs, travel insurance, donation) into customer carts without explicit consent. | **COMPLIANT**: Phase 1 is strictly an offline showroom showcase with zero checkout carts and zero online payments. Inquiries are 100% single-item transparent. | **PASS** |
| **03** | **Confirmshaming** | Using manipulative language to make users feel guilty or foolish for rejecting an offer (e.g. "No thanks, I hate saving money"). | **COMPLIANT**: Dialog close buttons use neutral, plain labels ("Close", "Cancel"). No derogatory, manipulative, or guilt-inducing copy exists. | **PASS** |
| **04** | **Forced Action** | Forcing a consumer to buy additional goods, sign up for an unrelated service, or share unwanted personal data to complete a transaction. | **COMPLIANT**: Inquiry forms (`EnquiryModal.tsx`) require only Name and 10-digit Phone. No Aadhaar, PAN, banking data, or social media handles are demanded. | **PASS** |
| **05** | **Subscription Trap** | Making cancellation of a paid subscription difficult, complex, or obfuscated compared to signing up. | **COMPLIANT**: No subscriptions exist on the website. For promotional updates, an explicit one-word opt-out (`Reply STOP`) is enforced across all messages. | **PASS** |
| **06** | **Interface Interference** | Designing UI to manipulate visual hierarchy, obscure relevant information, or highlight misleading choices over essential terms. | **COMPLIANT**: High-contrast typography, clear font sizes, transparent Legal Metrology MRP disclosures, and full terms expandable on every offer card. | **PASS** |
| **07** | **Bait and Switch** | Advertising a product or service at an attractive price but substituting it with an inferior or higher-priced alternative upon interaction. | **COMPLIANT**: Every featured product has verified model names, authentic BEE star ratings, CRS registration numbers, and realistic showroom MRPs. | **PASS** |
| **08** | **Drip Pricing** | Concealing elements of the final price until the end of the transaction or revealing hidden taxes and processing fees later. | **COMPLIANT**: Every price displayed conforms to Legal Metrology (Packaged Commodities) Rules 2011: explicitly marked "MRP (Inclusive of all statutory taxes)". | **PASS** |
| **09** | **Disguised Advertisement** | Masking commercial advertisements or promotional content as independent organic reviews, news articles, or editorial posts. | **COMPLIANT**: All reviews in `ReviewsSection.tsx` conform to IS 19000:2022 with authentic customer feedback, tagged explicitly with "Verified Showroom Purchase". | **PASS** |
| **10** | **Nagging** | Disrupting or harassing the consumer with repeated requests, popups, or prompts to accept an action they already rejected. | **COMPLIANT**: Zero auto-triggering aggressive popups, zero intrusive overlays. Modals only open upon explicit user click ("Inquire via WhatsApp" or "Book Service Visit"). | **PASS** |
| **11** | **Trick Questions** | Confusing wording, double negatives, or pre-ticked checkboxes to deceive consumers into providing unintended consent. | **COMPLIANT**: Unbundled checkboxes in `EnquiryModal.tsx`: Checkbox 1 (Mandatory Enquiry Callback) is unticked by default; Checkbox 2 (Optional WhatsApp Offers) is unticked by default. Plain-language bilingual English + Kannada text. | **PASS** |
| **12** | **SaaS / Software Billing Traps** | Silently converting free trials into paid subscriptions without timely notification. | **COMPLIANT**: No free-trial conversions, recurring charges, or card authorizations exist in the application architecture. | **PASS** |
| **13** | **Rogue Malwares** | Misleading users into downloading malware or software disguised as security patches or updates. | **COMPLIANT**: Zero third-party scripts, trackers, or embeds. Self-hosted fonts (`Noto Sans Kannada`), strict Content Security Policy (`apps/api/src/app.ts`), and pinned npm dependencies. | **PASS** |

---

## 2. Review & Sign-Off

* **Auditor**: Lead Security & Full-Stack Engineer
* **Target Audience**: Shiva's Electronics & Home Appliances Shoppers (Bhadravathi, Karnataka)
* **Status**: Complete Conformance to Consumer Protection Act 2019 & CCPA Dark Patterns Guidelines 2023.
