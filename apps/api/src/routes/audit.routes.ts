import { Router, Response } from 'express';
import { AuditLog } from '../models/AuditLog.js';
import { requireAuth, requireRole, AuthRequest } from '../middleware/auth.js';

export const auditRouter = Router();

/**
 * Admin GET: View immutable security audit logs (Owner role only)
 * Aligned with CERT-In 2022 180-day log review requirements.
 */
auditRouter.get('/', requireAuth, requireRole(['owner']), async (_req: AuthRequest, res: Response): Promise<void> => {
  try {
    const logs = await AuditLog.find().sort({ timestamp: -1 }).limit(100);
    res.json({ success: true, count: logs.length, data: logs });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch audit logs' });
  }
});
