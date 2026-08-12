import mongoose, { Schema, Document } from 'mongoose';

export type LeadershipRoleKey = 'president' | 'general-secretary';

export interface ILeadershipProfile extends Document {
  roleKey: LeadershipRoleKey;
  name: string;
  designation: string;
  image: string;
  shortQuote: string;
  bodyParagraphs: string[];
  signatureName: string;
  signatureLines: string[];
  signatureTitle: string;
  createdAt: Date;
  updatedAt: Date;
}

const LeadershipProfileSchema: Schema = new Schema(
  {
    roleKey: {
      type: String,
      required: true,
      unique: true,
      enum: ['president', 'general-secretary'],
    },
    name: { type: String, required: true, trim: true },
    designation: { type: String, required: true, trim: true },
    image: { type: String, required: true },
    shortQuote: { type: String, required: true, trim: true },
    bodyParagraphs: { type: [String], default: [] },
    signatureName: { type: String, default: '' },
    signatureLines: { type: [String], default: [] },
    signatureTitle: { type: String, default: '' },
  },
  { timestamps: true }
);

if (mongoose.models.LeadershipProfile) {
  delete mongoose.models.LeadershipProfile;
}

export default mongoose.model<ILeadershipProfile>(
  'LeadershipProfile',
  LeadershipProfileSchema
);
