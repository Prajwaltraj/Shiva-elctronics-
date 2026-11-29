import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { ENV } from '../config/env.js';
import { User, IUser, UserRole } from '../models/User.js';

export interface AuthRequest extends Request {
  user?: IUser;
  adminId?: string;
}

export interface TokenPayload {
  userId: string;
  email: string;
  role: UserRole;
  mfaVerified: boolean;
}

export async function requireAuth(
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    // 1. Extract token strictly from httpOnly cookie (Rule #3)
    const token = req.cookies?.shivas_auth_token;
    if (!token) {
      res.status(401).json({ success: false, error: 'Authentication required' });
      return;
    }

    // 2. Verify JWT signature
    const decoded = jwt.verify(token, ENV.JWT_SECRET) as TokenPayload;

    // 3. Ensure MFA was completed
    if (!decoded.mfaVerified) {
      res.status(403).json({
        success: false,
        error: 'MFA verification required',
        requireMfa: true,
      });
      return;
    }

    // 4. Verify user exists in database and is not locked out
    const user = await User.findById(decoded.userId);
    if (!user) {
      res.status(401).json({ success: false, error: 'User account not found' });
      return;
    }

    if (user.lockoutUntil && user.lockoutUntil > new Date()) {
      res.status(403).json({
        success: false,
        error: 'Account temporarily locked out due to security alerts',
      });
      return;
    }

    req.user = user;
    req.adminId = user._id.toString();
    next();
  } catch (error) {
    res.status(401).json({ success: false, error: 'Invalid or expired session' });
  }
}

export function requireRole(allowedRoles: UserRole[]) {
  return (req: AuthRequest, res: Response, next: NextFunction): void => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      res.status(403).json({
        success: false,
        error: 'Unauthorized: Insufficient administrative privileges',
      });
      return;
    }
    next();
  };
}
