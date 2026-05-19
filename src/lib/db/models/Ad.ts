import mongoose, { Schema, Document } from 'mongoose';

export interface IAd extends Document {
  title: string;
  placement: 'homepage-hero' | 'sidebar' | 'footer' | 'events-page' | 'architects-page';
  imageUrl: string;
  redirectUrl: string;
  advertiser?: string;
  startDate: Date;
  endDate: Date;
  isActive: boolean;
  isDeleted: boolean;
  clicks: number;
  impressions: number;
  displayOrder: number;
  createdAt: Date;
  updatedAt: Date;
}

const AdSchema = new Schema<IAd>(
  {
    title: { type: String, required: true },
    placement: {
      type: String,
      enum: ['homepage-hero', 'sidebar', 'footer', 'events-page', 'architects-page'],
      required: true,
    },
    imageUrl: { type: String, required: true },
    redirectUrl: { type: String, required: true },
    advertiser: { type: String },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    isActive: { type: Boolean, default: true },
    isDeleted: { type: Boolean, default: false },
    clicks: { type: Number, default: 0 },
    impressions: { type: Number, default: 0 },
    displayOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

AdSchema.index({ placement: 1, isActive: 1 });
AdSchema.index({ startDate: 1, endDate: 1 });

export const Ad = mongoose.models.Ad || mongoose.model<IAd>('Ad', AdSchema);
