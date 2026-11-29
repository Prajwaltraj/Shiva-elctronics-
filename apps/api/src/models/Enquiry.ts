import mongoose, { Schema, Document } from 'mongoose';

export interface IEnquiry extends Document {
  fullName: string;
  phoneEncrypted: {
    encryptedData: string;
    iv: string;
    authTag: string;
  };
  phoneHashed: string; // HMAC-SHA256 hash for search/indexing
  message?: string;
  productInterest?: string;
  consentEnquiry: boolean;
  consentPromotional: boolean;
  status: 'new' | 'contacted' | 'resolved' | 'archived';
  notes?: string;
  ipHash: string;
  createdAt: Date;
  updatedAt: Date;
  expiresAt: Date; // TTL index field for automated 12-month DPDP deletion
}

const EnquirySchema = new Schema<IEnquiry>(
  {
    fullName: { type: String, required: true, trim: true },
    phoneEncrypted: {
      encryptedData: { type: String, required: true },
      iv: { type: String, required: true },
      authTag: { type: String, required: true },
    },
    phoneHashed: { type: String, required: true, index: true },
    message: { type: String, trim: true },
    productInterest: { type: String, trim: true },
    consentEnquiry: { type: Boolean, required: true },
    consentPromotional: { type: Boolean, default: false, index: true },
    status: {
      type: String,
      enum: ['new', 'contacted', 'resolved', 'archived'],
      default: 'new',
      index: true,
    },
    notes: { type: String },
    ipHash: { type: String, required: true },
    expiresAt: {
      type: Date,
      required: true,
      index: { expires: 0 }, // MongoDB TTL Index: automatically deletes document when expiresAt arrives
    },
  },
  {
    timestamps: true,
    strict: 'throw',
  }
);

export const Enquiry = mongoose.model<IEnquiry>('Enquiry', EnquirySchema);
