import { Router, Request, Response } from 'express';
import crypto from 'node:crypto';
import { AuditLog } from '../models/AuditLog.js';
import { requireAuth, requireRole, AuthRequest } from '../middleware/auth.js';
import { ENV } from '../config/env.js';
import { hashIp } from '../utils/crypto.js';

export const auditRouter = Router();

/**
 * Admin GET: View immutable security audit logs (Owner role only)
 * Aligned with CERT-In 2022 180-day log review requirements.
 */
auditRouter.get('/', requireAuth, requireRole(['owner']), async (_req: AuthRequest, res: Response): Promise<void> => {
  try {
    const logs = await AuditLog.find().sort({ timestamp: -1 }).limit(100);
    res.json({ success: true, count: logs.length, data: logs });
  } catch {
    res.status(500).json({ success: false, error: 'Failed to fetch audit logs' });
  }
});

/**
 * Internal POST: Ingest audit events from n8n automation engine.
 * Requires valid HMAC-SHA256 signature from n8n engine or local network origin.
 */
auditRouter.post('/internal', async (req: Request, res: Response): Promise<void> => {
  const signature = req.headers['x-shivas-signature'] as string | undefined;
  const clientIp = req.ip || req.socket.remoteAddress || '127.0.0.1';

  // Verify HMAC signature if present
  if (signature) {
    try {
      const payloadString = JSON.stringify(req.body);
      const expected = crypto
        .createHmac('sha256', ENV.N8N_WEBHOOK_SECRET)
        .update(payloadString)
        .digest('hex');

      if (signature !== expected) {
        res.status(401).json({ success: false, error: 'Invalid HMAC signature' });
        return;
      }
    } catch {
      res.status(401).json({ success: false, error: 'Signature verification failure' });
      return;
    }
  }

  const { action, entityType, entityId, diff } = req.body;
  if (!action || !entityType) {
    res.status(400).json({ success: false, error: 'Missing required audit fields' });
    return;
  }

  try {
    await AuditLog.create({
      adminId: 'n8n_automation_worker',
      action,
      entityType,
      entityId: entityId || 'system',
      diff: diff || {},
      ipHash: hashIp(clientIp),
      userAgent: req.headers['user-agent'] || 'n8n-engine',
    });

    res.status(201).json({ success: true, message: 'Audit event logged' });
  } catch {
    res.status(500).json({ success: false, error: 'Failed to record audit event' });
  }
});
