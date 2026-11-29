import { Router, Request, Response } from 'express';
import { z } from 'zod';
import { ServiceTicket } from '../models/ServiceTicket.js';
import { AuditLog } from '../models/AuditLog.js';
import { requireAuth, AuthRequest } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validate.js';
import { encryptData, decryptData, hashPhone, hashIp } from '../utils/crypto.js';
import { logger } from '../utils/logger.js';
import { dispatchN8nWebhook } from '../utils/webhook.js';

export const serviceRouter = Router();

const serviceTicketSchema = z.object({
  fullName: z.string().min(2).max(100),
  phone: z.string().regex(/^\d{10}$/, 'Must be a 10-digit Indian phone number'),
  applianceCategory: z.string().min(2),
  area: z.string().min(2),
  preferredWindow: z.string().min(2),
  issueDescription: z.string().max(500).optional(),
});

/**
 * Public POST: Book after-sales service / installation visit
 */
serviceRouter.post(
  '/',
  validateRequest({ body: serviceTicketSchema }),
  async (req: Request, res: Response): Promise<void> => {
    const { fullName, phone, applianceCategory, area, preferredWindow, issueDescription } = req.body;
    const clientIp = req.ip || req.socket.remoteAddress || '127.0.0.1';

    try {
      const ticketId = `SRV-${Date.now().toString().slice(-6)}`;
      const phoneEncrypted = encryptData(phone);
      const phoneHashed = hashPhone(phone);

      const expiresAt = new Date();
      expiresAt.setFullYear(expiresAt.getFullYear() + 1);

      const ticket = new ServiceTicket({
        ticketId,
        fullName,
        phoneEncrypted,
        phoneHashed,
        applianceCategory,
        area,
        preferredWindow,
        issueDescription,
        status: 'pending',
        ipHash: hashIp(clientIp),
        expiresAt,
      });

      await ticket.save();

      // Trigger n8n async automation webhook (Workflow 02: Service request ticketing)
      dispatchN8nWebhook('webhook/service-request', {
        ticketId: ticket.ticketId,
        fullName: ticket.fullName,
        applianceCategory: ticket.applianceCategory,
        area: ticket.area,
        preferredWindow: ticket.preferredWindow,
        issueDescription: ticket.issueDescription,
        submittedAt: ticket.createdAt,
      }).catch(() => {});

      res.status(201).json({
        success: true,
        message: 'Service request booked successfully',
        ticketId,
      });
    } catch (error) {
      logger.error('Failed to create service ticket', { error: String(error) });
      res.status(500).json({ success: false, error: 'Failed to create service ticket' });
    }
  }
);

/**
 * Admin GET: List all service tickets
 */
serviceRouter.get('/', requireAuth, async (_req: AuthRequest, res: Response): Promise<void> => {
  try {
    const tickets = await ServiceTicket.find().sort({ createdAt: -1 });

    const decrypted = tickets.map((t) => {
      let plainPhone = 'Protected';
      try {
        plainPhone = decryptData(t.phoneEncrypted);
      } catch {
        plainPhone = 'Decryption Error';
      }

      return {
        id: t._id,
        ticketId: t.ticketId,
        fullName: t.fullName,
        phone: plainPhone,
        applianceCategory: t.applianceCategory,
        area: t.area,
        preferredWindow: t.preferredWindow,
        issueDescription: t.issueDescription,
        status: t.status,
        assignedTechnician: t.assignedTechnician,
        resolutionNotes: t.resolutionNotes,
        createdAt: t.createdAt,
      };
    });

    res.json({ success: true, count: decrypted.length, data: decrypted });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch service tickets' });
  }
});

/**
 * Admin PATCH: Update service ticket status / assign technician
 */
serviceRouter.patch(
  '/:id',
  requireAuth,
  validateRequest({
    body: z.object({
      status: z.enum(['pending', 'scheduled', 'in_progress', 'completed', 'cancelled']).optional(),
      assignedTechnician: z.string().optional(),
      resolutionNotes: z.string().optional(),
    }),
  }),
  async (req: AuthRequest, res: Response): Promise<void> => {
    const { id } = req.params;
    const clientIp = req.ip || req.socket.remoteAddress || '127.0.0.1';

    try {
      const updated = await ServiceTicket.findByIdAndUpdate(
        id,
        req.body,
        { new: true }
      );

      if (!updated) {
        res.status(404).json({ success: false, error: 'Service ticket not found' });
        return;
      }

      await AuditLog.create({
        adminId: req.adminId || 'unknown',
        action: 'UPDATE_SERVICE_TICKET',
        entityType: 'service_ticket',
        entityId: id,
        diff: req.body,
        ipHash: hashIp(clientIp),
        userAgent: req.headers['user-agent'],
      });

      res.json({ success: true, data: updated });
    } catch (error) {
      res.status(500).json({ success: false, error: 'Failed to update service ticket' });
    }
  }
);
