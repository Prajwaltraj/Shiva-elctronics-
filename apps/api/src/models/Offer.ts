import mongoose, { Schema, Document } from 'mongoose';

export interface IOffer extends Document {
  titleEn: string;
  titleKn: string;
  category: string;
  badgeEn: string;
  badgeKn: string;
  descriptionEn: string;
  descriptionKn: string;
  startDate: string; // ISO format (YYYY-MM-DD)
  endDate: string;   // ISO format (YYYY-MM-DD)
  termsEn: string[];
  termsKn: string[];
  whatsappInquiryKeyword: string;
  isActive: boolean;
  createdBy: string;
  updatedBy?: string;
  createdAt: Date;
  updatedAt: Date;
}

const OfferSchema = new Schema<IOffer>(
  {
    titleEn: { type: String, required: true, trim: true },
    titleKn: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    badgeEn: { type: String, required: true, trim: true },
    badgeKn: { type: String, required: true, trim: true },
    descriptionEn: { type: String, required: true, trim: true },
    descriptionKn: { type: String, required: true, trim: true },
    startDate: { type: String, required: true },
    endDate: { type: String, required: true },
    termsEn: [{ type: String, required: true }],
    termsKn: [{ type: String, required: true }],
    whatsappInquiryKeyword: { type: String, required: true, trim: true },
    isActive: { type: Boolean, default: true, index: true },
    createdBy: { type: String, required: true },
    updatedBy: { type: String },
  },
  {
    timestamps: true,
    strict: 'throw',
  }
);

export const Offer = mongoose.model<IOffer>('Offer', OfferSchema);
