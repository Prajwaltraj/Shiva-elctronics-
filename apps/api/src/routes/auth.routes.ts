import { Router, Request, Response } from 'express';
import argon2 from 'argon2';
import jwt from 'jsonwebtoken';
import { authenticator } from 'otplib';
import qrcode from 'qrcode';
import { z } from 'zod';
import { ENV } from '../config/env.js';
import { User } from '../models/User.js';
import { AuditLog } from '../models/AuditLog.js';
import { requireAuth, AuthRequest, TokenPayload } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validate.js';
import { hashIp } from '../utils/crypto.js';
import { logger } from '../utils/logger.js';

export const authRouter = Router();

// Zod validation schemas
const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

const mfaVerifySchema = z.object({
  mfaToken: z.string(), // Temporary token from step 1
  totpCode: z.string().length(6),
});

/**
 * Step 1: Admin Credentials Verification (Argon2id)
 */
authRouter.post(
  '/login',
  validateRequest({ body: loginSchema }),
  async (req: Request, res: Response): Promise<void> => {
    const { email, password } = req.body;
    const clientIp = req.ip || req.socket.remoteAddress || '127.0.0.1';

    try {
      const user = await User.findOne({ email: email.toLowerCase() });
      if (!user) {
        // Prevent user enumeration: generic error message
        res.status(401).json({ success: false, error: 'Invalid email or credentials' });
        return;
      }

      // Check lockout status
      if (user.lockoutUntil && user.lockoutUntil > new Date()) {
        res.status(403).json({
          success: false,
          error: 'Account temporarily locked out due to multiple failed attempts. Try again later.',
        });
        return;
      }

      // Verify password with Argon2id
      const passwordValid = await argon2.verify(user.passwordHash, password);
      if (!passwordValid) {
        user.failedLoginAttempts += 1;
        if (user.failedLoginAttempts >= 5) {
          // Lock out for 15 minutes after 5 consecutive failures
          user.lockoutUntil = new Date(Date.now() + 15 * 60 * 1000);
          logger.security('ADMIN_LOCKOUT_TRIGGERED', user._id.toString(), clientIp);
        }
        await user.save();
        res.status(401).json({ success: false, error: 'Invalid email or credentials' });
        return;
      }

      // Reset failed attempts on valid password
      user.failedLoginAttempts = 0;
      await user.save();

      // If TOTP MFA is not enabled yet, generate setup secret
      if (!user.totpEnabled || !user.totpSecret) {
        const secret = authenticator.generateSecret();
        user.totpSecret = secret;
        await user.save();

        const otpauthUrl = authenticator.keyuri(
          user.email,
          ENV.MFA_ISSUER,
          secret
        );
        const qrCodeDataUrl = await qrcode.toDataURL(otpauthUrl);

        // Issue temporary 5-minute setup token
        const mfaSetupToken = jwt.sign(
          { userId: user._id.toString(), email: user.email, setupMfa: true },
          ENV.JWT_SECRET,
          { expiresIn: '5m' }
        );

        res.json({
          success: true,
          requireMfaSetup: true,
          mfaToken: mfaSetupToken,
          qrCode: qrCodeDataUrl,
          secretKey: secret,
        });
        return;
      }

      // Issue temporary 5-minute MFA verification token
      const mfaTempToken = jwt.sign(
        { userId: user._id.toString(), email: user.email, mfaPending: true },
        ENV.JWT_SECRET,
        { expiresIn: '5m' }
      );

      res.json({
        success: true,
        requireMfaVerify: true,
        mfaToken: mfaTempToken,
      });
    } catch (error) {
      logger.error('Login error', { error: String(error) });
      res.status(500).json({ success: false, error: 'Internal server error' });
    }
  }
);

/**
 * Step 2: Mandatory TOTP MFA Verification & httpOnly Cookie Issuance
 */
authRouter.post(
  '/mfa/verify',
  validateRequest({ body: mfaVerifySchema }),
  async (req: Request, res: Response): Promise<void> => {
    const { mfaToken, totpCode } = req.body;
    const clientIp = req.ip || req.socket.remoteAddress || '127.0.0.1';

    try {
      const decoded = jwt.verify(mfaToken, ENV.JWT_SECRET) as any;
      const user = await User.findById(decoded.userId);

      if (!user || !user.totpSecret) {
        res.status(401).json({ success: false, error: 'MFA session expired' });
        return;
      }

      // Validate 6-digit TOTP code
      const isTotpValid = authenticator.check(totpCode, user.totpSecret);
      if (!isTotpValid) {
        res.status(401).json({ success: false, error: 'Invalid authenticator code' });
        return;
      }

      // Mark MFA as enabled if this was first-time setup
      if (!user.totpEnabled) {
        user.totpEnabled = true;
      }
      user.lastLoginAt = new Date();
      await user.save();

      // Issue final authenticated JWT token
      const payload: TokenPayload = {
        userId: user._id.toString(),
        email: user.email,
        role: user.role,
        mfaVerified: true,
      };

      const authToken = jwt.sign(payload, ENV.JWT_SECRET, {
        expiresIn: '8h', // 8-hour admin session timeout
      });

      // Set in httpOnly, Secure, SameSite=Strict cookie (Rule #3 in AGENTS.md)
      res.cookie('shivas_auth_token', authToken, {
        httpOnly: true,
        secure: ENV.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 8 * 60 * 60 * 1000,
        path: '/',
      });

      // Immutable security audit log
      await AuditLog.create({
        adminId: user._id.toString(),
        action: 'ADMIN_LOGIN_SUCCESS',
        entityType: 'user',
        entityId: user._id.toString(),
        ipHash: hashIp(clientIp),
        userAgent: req.headers['user-agent'],
      });

      res.json({
        success: true,
        message: 'Authentication successful',
        user: {
          id: user._id,
          email: user.email,
          fullName: user.fullName,
          role: user.role,
        },
      });
    } catch (error) {
      res.status(401).json({ success: false, error: 'Invalid or expired MFA session' });
    }
  }
);

/**
 * Logout Route: Clears the httpOnly cookie and logs audit event
 */
authRouter.post('/logout', requireAuth, async (req: AuthRequest, res: Response): Promise<void> => {
  const clientIp = req.ip || req.socket.remoteAddress || '127.0.0.1';

  if (req.user) {
    await AuditLog.create({
      adminId: req.user._id.toString(),
      action: 'ADMIN_LOGOUT',
      entityType: 'user',
      entityId: req.user._id.toString(),
      ipHash: hashIp(clientIp),
      userAgent: req.headers['user-agent'],
    });
  }

  res.clearCookie('shivas_auth_token', {
    httpOnly: true,
    secure: ENV.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/',
  });

  res.json({ success: true, message: 'Logged out successfully' });
});

/**
 * Session verification route
 */
authRouter.get('/me', requireAuth, (req: AuthRequest, res: Response) => {
  if (!req.user) {
    res.status(401).json({ success: false });
    return;
  }
  res.json({
    success: true,
    user: {
      id: req.user._id,
      email: req.user.email,
      fullName: req.user.fullName,
      role: req.user.role,
    },
  });
});
