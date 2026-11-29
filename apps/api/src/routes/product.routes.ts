import { Router, Request, Response } from 'express';
import { z } from 'zod';
import { Product } from '../models/Product.js';
import { AuditLog } from '../models/AuditLog.js';
import { requireAuth, AuthRequest } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validate.js';
import { hashIp } from '../utils/crypto.js';

export const productRouter = Router();

const productSchema = z.object({
  name: z.string().min(2),
  nameKn: z.string().min(2),
  category: z.enum(['tvs', 'refrigerators', 'washers', 'acs', 'kitchen']),
  brand: z.string().min(2),
  modelNumber: z.string().min(2),
  mrp: z.number().positive(),
  showroomAdvantageNote: z.string().min(5),
  showroomAdvantageNoteKn: z.string().min(5),
  beeRating: z.number().min(1).max(5).optional(),
  bisNumber: z.string().optional(),
  warranty: z.string().min(3),
  warrantyKn: z.string().min(3),
  features: z.array(z.string().min(2)),
  featuresKn: z.array(z.string().min(2)),
  badge: z.string().optional(),
  badgeKn: z.string().optional(),
  inStock: z.boolean().default(true),
});

/**
 * Public GET: Product catalog with optional category filtering
 */
productRouter.get('/', async (req: Request, res: Response): Promise<void> => {
  try {
    const { category, brand, inStock } = req.query;
    const filter: Record<string, unknown> = {};

    if (category && typeof category === 'string') filter.category = category;
    if (brand && typeof brand === 'string') filter.brand = brand;
    if (inStock !== undefined) filter.inStock = inStock === 'true';

    const products = await Product.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, count: products.length, data: products });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch products' });
  }
});

/**
 * Admin POST: Add new appliance to catalog
 */
productRouter.post(
  '/',
  requireAuth,
  validateRequest({ body: productSchema }),
  async (req: AuthRequest, res: Response): Promise<void> => {
    const clientIp = req.ip || req.socket.remoteAddress || '127.0.0.1';
    try {
      const product = new Product({
        ...req.body,
        updatedBy: req.adminId,
      });
      await product.save();

      await AuditLog.create({
        adminId: req.adminId || 'unknown',
        action: 'CREATE_PRODUCT',
        entityType: 'product',
        entityId: product._id.toString(),
        diff: { model: product.modelNumber, mrp: product.mrp },
        ipHash: hashIp(clientIp),
        userAgent: req.headers['user-agent'],
      });

      res.status(201).json({ success: true, data: product });
    } catch (error) {
      res.status(500).json({ success: false, error: 'Failed to create product' });
    }
  }
);

/**
 * Admin PUT: Update price, stock, or specs in real time
 */
productRouter.put(
  '/:id',
  requireAuth,
  validateRequest({ body: productSchema.partial() }),
  async (req: AuthRequest, res: Response): Promise<void> => {
    const { id } = req.params;
    const clientIp = req.ip || req.socket.remoteAddress || '127.0.0.1';

    try {
      const updatedProduct = await Product.findByIdAndUpdate(
        id,
        { ...req.body, updatedBy: req.adminId },
        { new: true, runValidators: true }
      );

      if (!updatedProduct) {
        res.status(404).json({ success: false, error: 'Product not found' });
        return;
      }

      await AuditLog.create({
        adminId: req.adminId || 'unknown',
        action: 'UPDATE_PRODUCT',
        entityType: 'product',
        entityId: id,
        diff: req.body,
        ipHash: hashIp(clientIp),
        userAgent: req.headers['user-agent'],
      });

      res.json({ success: true, data: updatedProduct });
    } catch (error) {
      res.status(500).json({ success: false, error: 'Failed to update product' });
    }
  }
);

/**
 * Admin DELETE: Remove product from catalog
 */
productRouter.delete('/:id', requireAuth, async (req: AuthRequest, res: Response): Promise<void> => {
  const { id } = req.params;
  const clientIp = req.ip || req.socket.remoteAddress || '127.0.0.1';

  try {
    const deleted = await Product.findByIdAndDelete(id);
    if (!deleted) {
      res.status(404).json({ success: false, error: 'Product not found' });
      return;
    }

    await AuditLog.create({
      adminId: req.adminId || 'unknown',
      action: 'DELETE_PRODUCT',
      entityType: 'product',
      entityId: id,
      ipHash: hashIp(clientIp),
      userAgent: req.headers['user-agent'],
    });

    res.json({ success: true, message: 'Product deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to delete product' });
  }
});
