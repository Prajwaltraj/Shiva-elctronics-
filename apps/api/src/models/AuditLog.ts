import mongoose, { Schema, Document } from 'mongoose';

export interface IAuditLog extends Document {
  adminId: string;
  action: string;
  entityType: 'offer' | 'product' | 'enquiry' | 'service_ticket' | 'user' | 'deal_notification';
  entityId?: string;
  diff?: Record<string, unknown>;
  ipHash: string;
  userAgent?: string;
  timestamp: Date;
}

const AuditLogSchema = new Schema<IAuditLog>(
  {
    adminId: { type: String, required: true, index: true },
    action: { type: String, required: true, index: true },
    entityType: {
      type: String,
      enum: ['offer', 'product', 'enquiry', 'service_ticket', 'user', 'deal_notification'],
      required: true,
      index: true,
    },
    entityId: { type: String },
    diff: { type: Schema.Types.Mixed },
    ipHash: { type: String, required: true },
    userAgent: { type: String },
    timestamp: { type: Date, default: Date.now, index: true },
  },
  {
    timestamps: false,
    strict: 'throw',
  }
);

// Retain security audit logs for at least 180 days as per CERT-In 2022 Directions
AuditLogSchema.index({ timestamp: 1 }, { expireAfterSeconds: 180 * 24 * 60 * 60 });

export const AuditLog = mongoose.model<IAuditLog>('AuditLog', AuditLogSchema);
