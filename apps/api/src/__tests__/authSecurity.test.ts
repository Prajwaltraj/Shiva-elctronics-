import { describe, it, expect } from 'vitest';
import argon2 from 'argon2';
import { authenticator } from 'otplib';

describe('Admin Authentication Security Controls', () => {
  const masterPassword = 'CorrectStrongPassword@2026';

  it('securely hashes passwords with Argon2id and verifies match', async () => {
    const hash = await argon2.hash(masterPassword, {
      type: argon2.argon2id,
      memoryCost: 65536,
      timeCost: 3,
    });

    expect(hash).toContain('$argon2id$');
    const isMatch = await argon2.verify(hash, masterPassword);
    expect(isMatch).toBe(true);

    const isWrongMatch = await argon2.verify(hash, 'WrongPassword');
    expect(isWrongMatch).toBe(false);
  });

  it('generates and verifies 6-digit TOTP MFA codes', () => {
    const secret = authenticator.generateSecret();
    expect(secret).toBeDefined();

    const token = authenticator.generate(secret);
    expect(token).toHaveLength(6);

    const isValid = authenticator.check(token, secret);
    expect(isValid).toBe(true);

    const isInvalid = authenticator.check('000000', secret);
    expect(isInvalid).toBe(false);
  });
});
