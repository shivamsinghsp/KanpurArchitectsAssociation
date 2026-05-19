import mongoose, { Schema, Document } from 'mongoose';

export interface ICMSPage extends Document {
  slug: string;
  title: string;
  sectionType: 'hero' | 'about' | 'membership' | 'contact' | 'stats' | 'sponsors' | 'custom';
  content: {
    heading?: string;
    subheading?: string;
    body?: string;
    imageUrl?: string;
    ctaText?: string;
    ctaLink?: string;
    items?: { label: string; value: string; icon?: string }[];
  };
  metaTitle?: string;
  metaDescription?: string;
  isActive: boolean;
  isDeleted: boolean;
  displayOrder: number;
  createdAt: Date;
  updatedAt: Date;
}

const CMSPageSchema = new Schema<ICMSPage>(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    sectionType: {
      type: String,
      enum: ['hero', 'about', 'membership', 'contact', 'stats', 'sponsors', 'custom'],
      required: true,
    },
    content: {
      heading: { type: String },
      subheading: { type: String },
      body: { type: String },
      imageUrl: { type: String },
      ctaText: { type: String },
      ctaLink: { type: String },
      items: [{ label: String, value: String, icon: String }],
    },
    metaTitle: { type: String },
    metaDescription: { type: String },
    isActive: { type: Boolean, default: true },
    isDeleted: { type: Boolean, default: false },
    displayOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

CMSPageSchema.index({ slug: 1 }, { unique: true });
CMSPageSchema.index({ sectionType: 1, isActive: 1 });

export const CMSPage =
  mongoose.models.CMSPage || mongoose.model<ICMSPage>('CMSPage', CMSPageSchema);
