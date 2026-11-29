import mongoose, { Schema, Document } from 'mongoose';

export interface IProduct extends Document {
  name: string;
  nameKn: string;
  category: 'tvs' | 'refrigerators' | 'washers' | 'acs' | 'kitchen';
  brand: string;
  modelNumber: string;
  mrp: number; // Maximum Retail Price inclusive of all taxes
  showroomAdvantageNote: string;
  showroomAdvantageNoteKn: string;
  beeRating?: number; // 1-5 Star BEE
  bisNumber?: string; // BIS CRS R-number
  warranty: string;
  warrantyKn: string;
  features: string[];
  featuresKn: string[];
  badge?: string;
  badgeKn?: string;
  inStock: boolean;
  updatedBy?: string;
  createdAt: Date;
  updatedAt: Date;
}

const ProductSchema = new Schema<IProduct>(
  {
    name: { type: String, required: true, trim: true },
    nameKn: { type: String, required: true, trim: true },
    category: {
      type: String,
      enum: ['tvs', 'refrigerators', 'washers', 'acs', 'kitchen'],
      required: true,
      index: true,
    },
    brand: { type: String, required: true, trim: true, index: true },
    modelNumber: { type: String, required: true, trim: true, unique: true },
    mrp: { type: Number, required: true, min: 0 },
    showroomAdvantageNote: { type: String, required: true },
    showroomAdvantageNoteKn: { type: String, required: true },
    beeRating: { type: Number, min: 1, max: 5 },
    bisNumber: { type: String, trim: true },
    warranty: { type: String, required: true },
    warrantyKn: { type: String, required: true },
    features: [{ type: String, required: true }],
    featuresKn: [{ type: String, required: true }],
    badge: { type: String, trim: true },
    badgeKn: { type: String, trim: true },
    inStock: { type: Boolean, default: true, index: true },
    updatedBy: { type: String },
  },
  {
    timestamps: true,
    strict: 'throw',
  }
);

export const Product = mongoose.model<IProduct>('Product', ProductSchema);
