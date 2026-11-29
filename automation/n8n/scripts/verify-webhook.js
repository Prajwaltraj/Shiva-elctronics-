#!/usr/bin/env node
/**
 * Shiva's Electronics & Home Appliances
 * n8n Webhook HMAC-SHA256 Signature Verification Helper
 * 
 * Verifies webhook payloads sent from Express API to self-hosted n8n instance.
 * Usage:
 *   node verify-webhook.js <payload_json_string> <signature_hex> [secret]
 */

import crypto from 'node:crypto';

const secret = process.argv[4] || process.env.N8N_WEBHOOK_SECRET || 'local_dev_n8n_hmac_secret_32_chars_long';
const payload = process.argv[2];
const signatureToVerify = process.argv[3];

if (!payload) {
  console.log(`
Usage:
  node verify-webhook.js '<payload_json>' '<signature>' [secret]

Or to generate a signature:
  node verify-webhook.js --generate '<payload_json>' [secret]
`);
  process.exit(1);
}

if (payload === '--generate') {
  const data = process.argv[3];
  const sec = process.argv[4] || secret;
  const sig = crypto.createHmac('sha256', sec).update(data).digest('hex');
  console.log('Generated HMAC-SHA256 Signature:');
  console.log(sig);
  process.exit(0);
}

const computed = crypto.createHmac('sha256', secret).update(payload).digest('hex');
const isValid = crypto.timingSafeEqual(Buffer.from(computed, 'hex'), Buffer.from(signatureToVerify || '', 'hex'));

console.log(`Payload: ${payload}`);
console.log(`Computed: ${computed}`);
console.log(`Received: ${signatureToVerify}`);
console.log(`Verification: ${isValid ? '✅ VALID SIGNATURE' : '❌ INVALID SIGNATURE'}`);

process.exit(isValid ? 0 : 1);
