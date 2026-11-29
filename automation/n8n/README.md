# Shiva's Electronics & Home Appliances: n8n Automation Engine

**Location**: Bhadravathi, Karnataka, India  
**Deployment Region**: India Region (`ap-south-1` Mumbai, AWS / local self-hosted)  
**Governing Standard**: `AGENTS.md` (DPDP Act 2023, CERT-In Directions 2022, TRAI TCCCPR 2018, IS 19000:2022)

---

## Architecture Overview

All background automation, asynchronous notifications, statutory retention sweepers, and festive deal broadcasts are executed by a **self-hosted, private n8n instance**.

```
+------------------+         HMAC-SHA256           +-----------------------+
|  Express API     | --------------------------> |  n8n Automation       |
|  (apps/api)      |   X-Shivas-Signature: <hex>  |  (Self-Hosted India)  |
|                  |   X-Shivas-Timestamp: <iso>  |                       |
+------------------+                              +-----------------------+
        ^                                                    |
        |               Internal Audit Reporting             |
        +----------------------------------------------------+
                        POST /api/audit-logs/internal
```

### Security & Compliance Controls
1. **Never Publicly Exposed**: The n8n editor is bound strictly to `127.0.0.1` or a private Docker bridge network (`172.28.0.0/16`). It is NEVER exposed to the public internet.
2. **HMAC-SHA256 Payload Signing**: Every webhook from Express to n8n is signed using a 32-byte shared secret (`N8N_WEBHOOK_SECRET`). Payloads with missing or invalid signatures are rejected immediately.
3. **Zero Plaintext Storage**: n8n workflows process sensitive customer identifiers in memory only. No customer data or phone numbers are written to persistent n8n execution history logs.
4. **TRAI TCCCPR 2018 & WhatsApp Commercial Compliance**: Promotional messages and festive deals are strictly dispatched to customers who explicitly ticked the optional promotional consent checkbox (`consentPromotional: true`). Every message includes an explicit opt-out instruction (`Reply STOP to unsubscribe`).
5. **DPDP Act 2023 & DPDP Rules 2025**: Automated 12-month data retention limits are verified monthly, and data subject rights (access, correction, erasure) generate cryptographically verifiable erasure certificates.

---

## 10 Production Workflows (`automation/n8n/workflows/`)

| # | Workflow File | Trigger | Purpose / Legal Framework |
| :--- | :--- | :--- | :--- |
| **01** | `01-new-enquiry-routing.json` | Webhook (`POST /webhook/new-enquiry`) | Verifies HMAC, alerts showroom owner (`+91 90357 15455`), and dispatches polite bilingual acknowledgment to customer. |
| **02** | `02-service-request-ticketing.json` | Webhook (`POST /webhook/service-request`) | Generates ticket ID, routes ticket by appliance team (HVAC, TVs, Major Appliances), and acknowledges customer with 24-48h SLA. |
| **03** | `03-offer-expiry-lifecycle.json` | Cron (`1 18 * * *` = 00:01 IST) | Evaluates active offers against `endDate`, automatically retires expired deals to prevent dark-pattern claims (CCPA 2023). |
| **04** | `04-consent-review-request.json` | Cron (`30 4 * * *` = 10:00 AM IST) | Enforces IS 19000:2022 review integrity: sends single-attempt feedback invitation to fulfilled orders with marketing consent. |
| **05** | `05-dpdp-data-rights.json` | Webhook (`POST /webhook/dpdp-rights`) | Handles DPDP Data Principal rights (Access, Correction, Erasure) and generates cryptographic Erasure Certificates. |
| **06** | `06-retention-sweeper.json` | Cron (`30 21 28-31 * *` = Monthly 03:00 IST) | Audits MongoDB 12-month TTL data eviction under DPDP Act 2023 Sec 8(7) and issues compliance reports to Grievance Officer. |
| **07** | `07-security-alerts.json` | Webhook (`POST /webhook/security-alert`) | Real-time threat alerts for brute-force lockouts, NoSQL injection attempts, and unauthorized admin logins. |
| **08** | `08-weekly-backup-verification.json` | Cron (`30 22 * * 6` = Sun 04:00 AM IST) | Validates weekly encrypted MongoDB dump (`AES-256-GCM`), verifies SHA-256 checksum, uploads to AWS `ap-south-1` cold storage. |
| **09** | `09-certin-incident-trigger.json` | Webhook (`POST /webhook/certin-incident`) | Initiates 6-hour statutory reporting countdown under CERT-In Directions 28 April 2022 and auto-generates Annexure I draft. |
| **10** | `10-deal-broadcast-runner.json` | Webhook (`POST /webhook/deal-broadcast`) | Broadcasts festive deals to opted-in customers triggered live by the showroom owner from the Admin Portal. |

---

## Verifying Webhook Signatures via CLI

A helper script is provided in `automation/n8n/scripts/verify-webhook.js`:

```bash
# 1. Generate an HMAC-SHA256 signature for test payload
node automation/n8n/scripts/verify-webhook.js --generate '{"event":"NEW_ENQUIRY"}'

# 2. Verify signature against payload
node automation/n8n/scripts/verify-webhook.js '{"event":"NEW_ENQUIRY"}' '<signature_hex>'
```

---

## Self-Hosting Setup in Docker

To run the n8n automation engine locally or in staging:

```bash
docker run -d \
  --name shivas-n8n \
  -p 127.0.0.1:5678:5678 \
  -e N8N_BASIC_AUTH_ACTIVE=true \
  -e N8N_BASIC_AUTH_USER=admin \
  -e N8N_BASIC_AUTH_PASSWORD=your_secure_password \
  -e N8N_WEBHOOK_SECRET=local_dev_n8n_hmac_secret_32_chars_long \
  -e GENERIC_TIMEZONE=Asia/Kolkata \
  -e TZ=Asia/Kolkata \
  -v n8n_data:/home/node/.n8n \
  n8nio/n8n:1.64.0
```

To import the workflows:
1. Open the internal n8n UI at `http://127.0.0.1:5678`.
2. Navigate to **Workflows** -> **Import from File**.
3. Select any of the files in `automation/n8n/workflows/`.
