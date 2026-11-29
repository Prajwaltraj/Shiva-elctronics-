import { describe, it, expect } from 'vitest';
import { encryptData, decryptData, hashPhone, hashIp } from '../utils/crypto.js';

describe('Field-Level Encryption & Hashing Security Controls', () => {
  const samplePhone = '9035715455';

  it('successfully encrypts and decrypts sensitive phone numbers with AES-256-GCM', () => {
    const encrypted = encryptData(samplePhone);

    expect(encrypted.encryptedData).toBeDefined();
    expect(encrypted.iv).toHaveLength(24); // 12 bytes = 24 hex chars
    expect(encrypted.authTag).toHaveLength(32); // 16 bytes = 32 hex chars

    const decrypted = decryptData(encrypted);
    expect(decrypted).toBe(samplePhone);
  });

  it('uses unique random IVs so identical phone numbers produce different ciphertexts', () => {
    const enc1 = encryptData(samplePhone);
    const enc2 = encryptData(samplePhone);

    expect(enc1.encryptedData).not.toBe(enc2.encryptedData);
    expect(enc1.iv).not.toBe(enc2.iv);

    expect(decryptData(enc1)).toBe(samplePhone);
    expect(decryptData(enc2)).toBe(samplePhone);
  });

  it('throws an error if ciphertext or authentication tag is tampered with', () => {
    const encrypted = encryptData(samplePhone);
    // Tamper with the ciphertext
    const tampered = {
      ...encrypted,
      encryptedData: 'deadbeef' + encrypted.encryptedData.slice(8),
    };

    expect(() => decryptData(tampered)).toThrow();
  });

  it('generates consistent deterministic HMAC-SHA256 for phone query indexing', () => {
    const hash1 = hashPhone(samplePhone);
    const hash2 = hashPhone('90357-15455'); // With hyphens
    const hash3 = hashPhone('+91 90357 15455'); // With country code

    expect(hash1).toHaveLength(64);
    expect(hash1).toBe(hash2);
    expect(hash1).toBe(hash3);
  });

  it('generates privacy-safe salted IP hashes for CERT-In audit logs', () => {
    const ipHash = hashIp('103.21.244.1');
    expect(ipHash).toBeDefined();
    expect(ipHash).toHaveLength(32);
  });
});
