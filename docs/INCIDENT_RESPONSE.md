# Shiva's Electronics & Home Appliances: Security Incident Response Plan & CERT-In Playbook

**Governing Directives**:
1. CERT-In Directions under Subsection (6) of Section 70B of the Information Technology Act 2000 (Ref: No. 20(3)/2022-CERT-In dated 28 April 2022).
2. Digital Personal Data Protection Act 2023 Section 8(6) & DPDP Rules 2025 (Data Breach Reporting).

---

## 1. Statutory Mandates & Strict Time Windows

### A. The 6-Hour CERT-In Reporting Rule
Under the CERT-In Directions of 28 April 2022, any cybersecurity incident of a specified nature (unauthorized access to database, ransomware, targeted scanning, denial of service, data breach) **MUST be reported to CERT-In within six (6) hours** of noticing or being brought to notice of such incident.

* **Reporting Email**: `incident@cert-in.org.in`
* **Help Desk Phone**: `1800-11-4949`
* **Reporting Format**: CERT-In Incident Reporting Form (Annexure I)

### B. DPDP Personal Data Breach Notification
Under Section 8(6) of the DPDP Act 2023 and DPDP Rules 2025:
* In the event of a personal data breach, the Data Fiduciary must give the **Data Protection Board of India (DPB)** and each affected Data Principal intimation of such breach in such form and manner as prescribed.

---

## 2. Emergency Incident Response Matrix

| Role | Contact Person | Phone / Emergency Channel |
| :--- | :--- | :--- |
| **Showroom Owner** | Proprietor / Manager | `+91 90357 15455` |
| **Showroom Landline** | Store Front Desk | `+91 80438 06132` |
| **Designated Grievance Officer** | `{{GRIEVANCE_OFFICER_NAME}}` | `{{GRIEVANCE_OFFICER_PHONE}}` |
| **Grievance Support Email** | Operations Team | `{{GRIEVANCE_OFFICER_EMAIL}}` |
| **CERT-In Emergency Desk** | CERT-In Incident Handling Unit | `incident@cert-in.org.in` / `1800-11-4949` |

---

## 3. Incident Response Playbook (Phase by Phase)

### Phase 1: Identification & Triage (T + 0 to 30 Minutes)
1. **Trigger Alert**: Detection via n8n Workflow 07 (`07-security-alerts.json`), Cloudflare security event, or unusual system exception.
2. **Start the Clock**: Log the exact timestamp in Indian Standard Time (IST, UTC+05:30) synchronized via NIC/NPL NTP servers.
3. **Assess Scope**: Determine if personal data was accessed. Note: In Shiva's Electronics database, phone numbers are encrypted via AES-256-GCM; verify if encryption keys were compromised.

### Phase 2: Containment & Evidence Preservation (T + 30 to 90 Minutes)
1. **Isolate Affected Systems**:
   * Block attacker IP address at Cloudflare WAF edge immediately.
   * If API is compromised, invoke emergency circuit breaker to reject untrusted requests.
2. **Snapshot Forensic Logs**:
   * Export immutable audit logs from `AuditLog` collection for the past 180 days.
   * Lock database dump using AES-256 with checksum calculation.

### Phase 3: CERT-In Annexure I Draft & Submission (T + 90 to 240 Minutes - Must be < 6 Hours)
Execute n8n Workflow 09 (`09-certin-incident-trigger.json`) or complete the template below:

```text
================================================================================
CERT-IN CYBER SECURITY INCIDENT REPORTING FORM (ANNEXURE I)
================================================================================
1. Name of the Organisation: Shiva's Electronics & Home Appliances
2. Contact Person: {{GRIEVANCE_OFFICER_NAME}}
3. Address: B.H. Road, Opp. Kanchana Hotel, Near Railway Station, VISL Area,
            Bhadravathi, Karnataka – 577301
4. Contact Details: Phone: +91 90357 15455 / Email: {{GRIEVANCE_OFFICER_EMAIL}}
5. Nature of Incident: [ ] Ransomware  [ ] Data Breach  [X] Unauthorized Access Attempt
                       [ ] Denial of Service  [ ] Website Defacement
6. Date and Time of Incident Detection: [INSERT_IST_TIMESTAMP]
7. Time Zone: IST (UTC+05:30) - Clocks synced to NPL / NIC NTP
8. Affected Systems & IP Addresses: [INSERT_DETAILS]
9. Perimeter Defence in Place: Cloudflare WAF + TLS 1.3 + Helmet CSP + Argon2id MFA
10. Impact Assessment: Personal data is encrypted at rest with AES-256-GCM.
11. Immediate Remedial Actions Taken: IP blocked at Cloudflare edge, admin credentials
    rotated, audit trail preserved for 180 days.
================================================================================
```
Send the filled report to `incident@cert-in.org.in`.

### Phase 4: DPDP Data Protection Board Notification (If Applicable)
If verified that personal data was improperly accessed or exfiltrated:
1. Submit formal breach intimation to the Data Protection Board of India detailing:
   * Nature and extent of breach
   * Likely consequences
   * Mitigating measures taken (e.g. phone numbers protected with AES-256-GCM authenticated encryption)
2. Send plain-language bilingual notification (English + Kannada) via WhatsApp/SMS to affected customers advising vigilance against phishing.

### Phase 5: Post-Incident Review & Root Cause Analysis (Within 7 Days)
1. Conduct code & configuration review.
2. Update firewall and rate limit thresholds.
3. File formal closure report in internal audit log.
