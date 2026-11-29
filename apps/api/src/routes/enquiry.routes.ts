import { Router, Request, Response } from 'express';
import { z } from 'zod';
import { Enquiry } from '../models/Enquiry.js';
import { AuditLog } from '../models/AuditLog.js';
import { requireAuth, AuthRequest } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validate.js';
import { encryptData, decryptData, hashPhone, hashIp } from '../utils/crypto.js';
import { logger } from '../utils/logger.js';
import { dispatchN8nWebhook } from '../utils/webhook.js';

export const enquiryRouter = Router();

const publicEnquirySchema = z.object({
  fullName: z.string().min(2).max(100),
  phone: z.string().regex(/^\d{10}$/, 'Must be a valid 10-digit Indian phone number'),
  message: z.string().max(500).optional(),
  productInterest: z.string().max(150).optional(),
  consentEnquiry: z.literal(true),
  consentPromotional: z.boolean().default(false),
  honeypot: z.string().max(0).optional(), // Must be empty
});

/**
 * Public POST: Submit enquiry with AES-256-GCM field encryption & DPDP consent
 */
enquiryRouter.post(
  '/',
  validateRequest({ body: publicEnquirySchema }),
  async (req: Request, res: Response): Promise<void> => {
    const { fullName, phone, message, productInterest, consentEnquiry, consentPromotional, honeypot } = req.body;
    const clientIp = req.ip || req.socket.remoteAddress || '127.0.0.1';

    // Honeypot check: reject bots quietly
    if (honeypot && honeypot.length > 0) {
      res.status(201).json({ success: true, message: 'Enquiry received' });
      return;
    }

    try {
      // 1. Field-Level Encryption for phone number (DPDP Act 2023 safeguard)
      const phoneEncrypted = encryptData(phone);
      const phoneHashed = hashPhone(phone);

      // 2. Automated 12-month retention expiry date
      const expiresAt = new Date();
      expiresAt.setFullYear(expiresAt.getFullYear() + 1);

      const enquiry = new Enquiry({
        fullName,
        phoneEncrypted,
        phoneHashed,
        message,
        productInterest,
        consentEnquiry,
        consentPromotional,
        status: 'new',
        ipHash: hashIp(clientIp),
        expiresAt,
      });

      await enquiry.save();

      // Trigger n8n async automation webhook (Workflow 01: Inbound enquiry routing)
      dispatchN8nWebhook('webhook/new-enquiry', {
        enquiryId: String(enquiry._id),
        fullName: enquiry.fullName,
        productInterest: enquiry.productInterest,
        consentPromotional: enquiry.consentPromotional,
        submittedAt: enquiry.createdAt,
      }).catch(() => {});

      res.status(201).json({
        success: true,
        message: 'Enquiry submitted successfully. Showroom staff will contact you shortly.',
      });
    } catch (error) {
      logger.error('Failed to save enquiry', { error: String(error) });
      res.status(500).json({ success: false, error: 'Failed to process enquiry' });
    }
  }
);

/**
 * Admin GET: List customer enquiries with decrypted phone numbers
 */
enquiryRouter.get('/', requireAuth, async (_req: AuthRequest, res: Response): Promise<void> => {
  try {
    const enquiries = await Enquiry.find().sort({ createdAt: -1 });

    const decryptedList = enquiries.map((item) => {
      let plainPhone = 'Protected';
      try {
        plainPhone = decryptData(item.phoneEncrypted);
      } catch {
        plainPhone = 'Decryption Error';
      }

      return {
        id: item._id,
        fullName: item.fullName,
        phone: plainPhone,
        message: item.message,
        productInterest: item.productInterest,
        consentEnquiry: item.consentEnquiry,
        consentPromotional: item.consentPromotional,
        status: item.status,
        createdAt: item.createdAt,
        expiresAt: item.expiresAt,
      };
    });

    res.json({ success: true, count: decryptedList.length, data: decryptedList });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch enquiries' });
  }
});

/**
 * Admin PATCH: Update enquiry status
 */
enquiryRouter.patch(
  '/:id/status',
  requireAuth,
  validateRequest({
    body: z.object({
      status: z.enum(['new', 'contacted', 'resolved', 'archived']),
      notes: z.string().optional(),
    }),
  }),
  async (req: AuthRequest, res: Response): Promise<void> => {
    const { id } = req.params;
    const { status, notes } = req.body;
    const clientIp = req.ip || req.socket.remoteAddress || '127.0.0.1';

    try {
      const updated = await Enquiry.findByIdAndUpdate(
        id,
        { status, ...(notes ? { notes } : {}) },
        { new: true }
      );

      if (!updated) {
        res.status(404).json({ success: false, error: 'Enquiry not found' });
        return;
      }

      await AuditLog.create({
        adminId: req.adminId || 'unknown',
        action: 'UPDATE_ENQUIRY_STATUS',
        entityType: 'enquiry',
        entityId: id,
        diff: { status, notes },
        ipHash: hashIp(clientIp),
        userAgent: req.headers['user-agent'],
      });

      res.json({ success: true, data: updated });
    } catch (error) {
      res.status(500).json({ success: false, error: 'Failed to update enquiry status' });
    }
  }
);

/**
 * Admin DELETE: DPDP Act 2023 Right to Erasure
 */
enquiryRouter.delete('/:id', requireAuth, async (req: AuthRequest, res: Response): Promise<void> => {
  const { id } = req.params;
  const clientIp = req.ip || req.socket.remoteAddress || '127.0.0.1';

  try {
    const deleted = await Enquiry.findByIdAndDelete(id);
    if (!deleted) {
      res.status(404).json({ success: false, error: 'Enquiry not found' });
      return;
    }

    await AuditLog.create({
      adminId: req.adminId || 'unknown',
      action: 'DPDP_ERASURE_ENQUIRY',
      entityType: 'enquiry',
      entityId: id,
      ipHash: hashIp(clientIp),
      userAgent: req.headers['user-agent'],
    });

    res.json({ success: true, message: 'Customer record erased in accordance with DPDP Act 2023' });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to erase enquiry' });
  }
});
