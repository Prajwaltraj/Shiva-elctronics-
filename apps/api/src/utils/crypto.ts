import crypto from 'crypto';
import { ENV } from '../config/env.js';

const ALGORITHM = 'aes-256-gcm';
const KEY = Buffer.from(ENV.FIELD_ENCRYPTION_KEY, 'hex');

export interface EncryptedField {
  encryptedData: string; // hex
  iv: string;            // hex
  authTag: string;       // hex
}

/**
 * Field-Level Encryption using AES-256-GCM (DPDP Act 2023 Security Safeguard)
 * Encrypts sensitive personal data such as customer phone numbers.
 */
export function encryptData(plainText: string): EncryptedField {
  const iv = crypto.randomBytes(12); // 96-bit IV recommended for GCM
  const cipher = crypto.createCipheriv(ALGORITHM, KEY, iv);
  
  let encrypted = cipher.update(plainText, 'utf8', 'hex');
  encrypted += cipher.final('hex');
  const authTag = cipher.getAuthTag().toString('hex');

  return {
    encryptedData: encrypted,
    iv: iv.toString('hex'),
    authTag,
  };
}

/**
 * Decrypts AES-256-GCM ciphertext
 */
export function decryptData(encrypted: EncryptedField): string {
  const decipher = crypto.createDecipheriv(
    ALGORITHM,
    KEY,
    Buffer.from(encrypted.iv, 'hex')
  );
  decipher.setAuthTag(Buffer.from(encrypted.authTag, 'hex'));

  let decrypted = decipher.update(encrypted.encryptedData, 'hex', 'utf8');
  decrypted += decipher.final('utf8');
  return decrypted;
}

/**
 * Deterministic HMAC-SHA256 for fast indexed lookups without exposing plain text
 */
export function hashPhone(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  const normalized = digits.length >= 10 ? digits.slice(-10) : digits;
  return crypto
    .createHmac('sha256', KEY)
    .update(normalized)
    .digest('hex');
}

/**
 * Salted IP hash for privacy-safe logs and DPDP consent tracking
 */
export function hashIp(ip: string): string {
  return crypto
    .createHmac('sha256', KEY)
    .update(ip)
    .digest('hex')
    .slice(0, 32);
}
