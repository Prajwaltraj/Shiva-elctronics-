import mongoose, { Schema, Document } from 'mongoose';

export interface IServiceTicket extends Document {
  ticketId: string;
  fullName: string;
  phoneEncrypted: {
    encryptedData: string;
    iv: string;
    authTag: string;
  };
  phoneHashed: string;
  applianceCategory: string;
  area: string;
  preferredWindow: string;
  issueDescription?: string;
  status: 'pending' | 'scheduled' | 'in_progress' | 'completed' | 'cancelled';
  assignedTechnician?: string;
  resolutionNotes?: string;
  ipHash: string;
  createdAt: Date;
  updatedAt: Date;
  expiresAt: Date; // TTL index field
}

const ServiceTicketSchema = new Schema<IServiceTicket>(
  {
    ticketId: { type: String, required: true, unique: true, index: true },
    fullName: { type: String, required: true, trim: true },
    phoneEncrypted: {
      encryptedData: { type: String, required: true },
      iv: { type: String, required: true },
      authTag: { type: String, required: true },
    },
    phoneHashed: { type: String, required: true, index: true },
    applianceCategory: { type: String, required: true },
    area: { type: String, required: true, trim: true },
    preferredWindow: { type: String, required: true },
    issueDescription: { type: String, trim: true },
    status: {
      type: String,
      enum: ['pending', 'scheduled', 'in_progress', 'completed', 'cancelled'],
      default: 'pending',
      index: true,
    },
    assignedTechnician: { type: String },
    resolutionNotes: { type: String },
    ipHash: { type: String, required: true },
    expiresAt: {
      type: Date,
      required: true,
      index: { expires: 0 },
    },
  },
  {
    timestamps: true,
    strict: 'throw',
  }
);

export const ServiceTicket = mongoose.model<IServiceTicket>(
  'ServiceTicket',
  ServiceTicketSchema
);
