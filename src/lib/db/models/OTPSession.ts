import mongoose, { Schema, Document } from 'mongoose';

export interface IOTPSession extends Document {
  phone: string;
  otpHash: string;
  attempts: number;
  isUsed: boolean;
  expiresAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

const OTPSessionSchema = new Schema<IOTPSession>(
  {
    phone: { type: String, required: true },
    otpHash: { type: String, required: true },
    attempts: { type: Number, default: 0 },
    isUsed: { type: Boolean, default: false },
    expiresAt: { type: Date, required: true },
  },
  { timestamps: true }
);

// Auto-delete expired documents
OTPSessionSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });
OTPSessionSchema.index({ phone: 1, createdAt: -1 });

export const OTPSession =
  mongoose.models.OTPSession || mongoose.model<IOTPSession>('OTPSession', OTPSessionSchema);
