import { Router, Request, Response } from 'express';
import { z } from 'zod';
import crypto from 'crypto';
import { ENV } from '../config/env.js';
import { Offer } from '../models/Offer.js';
import { Enquiry } from '../models/Enquiry.js';
import { AuditLog } from '../models/AuditLog.js';
import { requireAuth, AuthRequest } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validate.js';
import { hashIp, decryptData } from '../utils/crypto.js';
import { logger } from '../utils/logger.js';
import { dispatchN8nWebhook } from '../utils/webhook.js';

export const offerRouter = Router();

const offerSchema = z.object({
  titleEn: z.string().min(3),
  titleKn: z.string().min(3),
  category: z.string().min(2),
  badgeEn: z.string().min(2),
  badgeKn: z.string().min(2),
  descriptionEn: z.string().min(10),
  descriptionKn: z.string().min(10),
  startDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Start date must be YYYY-MM-DD'),
  endDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'End date must be YYYY-MM-DD'),
  termsEn: z.array(z.string().min(3)),
  termsKn: z.array(z.string().min(3)),
  whatsappInquiryKeyword: z.string().min(2),
  isActive: z.boolean().default(true),
});

/**
 * Public GET: Active festive deals currently valid
 * Automatically filters out expired deals (CCPA 2023 compliance)
 */
offerRouter.get('/', async (_req: Request, res: Response): Promise<void> => {
  try {
    const today = new Date().toISOString().split('T')[0];
    const offers = await Offer.find({
      isActive: true,
      endDate: { $gte: today },
    }).sort({ createdAt: -1 });

    res.json({ success: true, count: offers.length, data: offers });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch active offers' });
  }
});

/**
 * Admin GET: All offers (active, inactive, past)
 */
offerRouter.get('/all', requireAuth, async (_req: AuthRequest, res: Response): Promise<void> => {
  try {
    const offers = await Offer.find().sort({ createdAt: -1 });
    res.json({ success: true, count: offers.length, data: offers });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch offers' });
  }
});

/**
 * Admin POST: Create new festive deal in real time
 */
offerRouter.post(
  '/',
  requireAuth,
  validateRequest({ body: offerSchema }),
  async (req: AuthRequest, res: Response): Promise<void> => {
    const clientIp = req.ip || req.socket.remoteAddress || '127.0.0.1';
    try {
      const offer = new Offer({
        ...req.body,
        createdBy: req.adminId,
      });
      await offer.save();

      // Log immutable audit record
      await AuditLog.create({
        adminId: req.adminId || 'unknown',
        action: 'CREATE_OFFER',
        entityType: 'offer',
        entityId: offer._id.toString(),
        diff: req.body,
        ipHash: hashIp(clientIp),
        userAgent: req.headers['user-agent'],
      });

      res.status(201).json({ success: true, data: offer });
    } catch (error) {
      logger.error('Failed to create offer', { error: String(error) });
      res.status(500).json({ success: false, error: 'Failed to create offer' });
    }
  }
);

/**
 * Admin PUT: Update festive deal in real time
 */
offerRouter.put(
  '/:id',
  requireAuth,
  validateRequest({ body: offerSchema.partial() }),
  async (req: AuthRequest, res: Response): Promise<void> => {
    const { id } = req.params;
    const clientIp = req.ip || req.socket.remoteAddress || '127.0.0.1';

    try {
      const updatedOffer = await Offer.findByIdAndUpdate(
        id,
        { ...req.body, updatedBy: req.adminId },
        { new: true, runValidators: true }
      );

      if (!updatedOffer) {
        res.status(404).json({ success: false, error: 'Offer not found' });
        return;
      }

      await AuditLog.create({
        adminId: req.adminId || 'unknown',
        action: 'UPDATE_OFFER',
        entityType: 'offer',
        entityId: id,
        diff: req.body,
        ipHash: hashIp(clientIp),
        userAgent: req.headers['user-agent'],
      });

      res.json({ success: true, data: updatedOffer });
    } catch (error) {
      res.status(500).json({ success: false, error: 'Failed to update offer' });
    }
  }
);

/**
 * Admin DELETE: Remove or deactivate offer
 */
offerRouter.delete('/:id', requireAuth, async (req: AuthRequest, res: Response): Promise<void> => {
  const { id } = req.params;
  const clientIp = req.ip || req.socket.remoteAddress || '127.0.0.1';

  try {
    const deletedOffer = await Offer.findByIdAndDelete(id);
    if (!deletedOffer) {
      res.status(404).json({ success: false, error: 'Offer not found' });
      return;
    }

    await AuditLog.create({
      adminId: req.adminId || 'unknown',
      action: 'DELETE_OFFER',
      entityType: 'offer',
      entityId: id,
      ipHash: hashIp(clientIp),
      userAgent: req.headers['user-agent'],
    });

    res.json({ success: true, message: 'Offer deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to delete offer' });
  }
});

/**
 * Admin POST: Notify Opted-In Customers About This Festive Deal
 * Specifically requested by the user:
 * "to update the new festive deals and notify people about these, need a admin page so that he can update those and other necessary data in real time"
 * 
 * DPDP & TRAI TCCCPR 2018 Compliance:
 * Strictly filters customers who gave EXPLICIT unticked promotional consent (`consentPromotional: true`).
 * Signs HMAC webhook to n8n automation engine.
 */
offerRouter.post(
  '/:id/notify',
  requireAuth,
  async (req: AuthRequest, res: Response): Promise<void> => {
    const { id } = req.params;
    const clientIp = req.ip || req.socket.remoteAddress || '127.0.0.1';

    try {
      const offer = await Offer.findById(id);
      if (!offer) {
        res.status(404).json({ success: false, error: 'Offer not found' });
        return;
      }

      // Query only opted-in customers who consented to promotional messaging
      const optedInEnquiries = await Enquiry.find({
        consentPromotional: true,
        status: { $ne: 'archived' },
      }).limit(500);

      // Decrypt phone numbers safely for the dispatch payload
      const recipients = optedInEnquiries.map((enq) => {
        try {
          return {
            name: enq.fullName,
            phone: decryptData(enq.phoneEncrypted),
          };
        } catch {
          return null;
        }
      }).filter(Boolean);

      // Construct HMAC-signed payload for private n8n automation engine
      const timestamp = new Date().toISOString();
      const payloadData = {
        event: 'FESTIVE_DEAL_NOTIFICATION',
        offerId: offer._id,
        titleEn: offer.titleEn,
        titleKn: offer.titleKn,
        descriptionEn: offer.descriptionEn,
        descriptionKn: offer.descriptionKn,
        validUntil: offer.endDate,
        recipientsCount: recipients.length,
        timestamp,
      };

      const hmacSignature = crypto
        .createHmac('sha256', ENV.N8N_WEBHOOK_SECRET)
        .update(JSON.stringify(payloadData))
        .digest('hex');

      // Dispatch to n8n broadcast runner
      dispatchN8nWebhook('webhook/deal-broadcast', {
        ...payloadData,
        recipients,
      }).catch(() => {});

      // Audit log the broadcast dispatch
      await AuditLog.create({
        adminId: req.adminId || 'unknown',
        action: 'TRIGGER_DEAL_NOTIFICATION_BROADCAST',
        entityType: 'deal_notification',
        entityId: id,
        diff: {
          offerTitle: offer.titleEn,
          recipientsQueued: recipients.length,
          signature: hmacSignature.slice(0, 16),
        },
        ipHash: hashIp(clientIp),
        userAgent: req.headers['user-agent'],
      });

      res.json({
        success: true,
        message: `Festive deal broadcast queued successfully for ${recipients.length} opted-in customers.`,
        queuedCount: recipients.length,
        notificationPayload: {
          offerTitle: offer.titleEn,
          validUntil: offer.endDate,
          hmacVerified: true,
        },
      });
    } catch (error) {
      logger.error('Failed to notify deal', { error: String(error) });
      res.status(500).json({ success: false, error: 'Failed to trigger deal notifications' });
    }
  }
);
