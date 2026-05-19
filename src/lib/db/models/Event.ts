import mongoose, { Schema, Document } from 'mongoose';

export interface IEvent extends Document {
  title: string;
  slug: string;
  description?: string;
  shortDescription?: string;
  startDate: Date;
  endDate: Date;
  registrationDeadline?: Date;
  venue?: string;
  venueAddress?: string;
  isOnline: boolean;
  onlineLink?: string;
  bannerImage?: string;
  gallery: string[];
  category?: 'conference' | 'workshop' | 'seminar' | 'social' | 'agm' | 'other';
  tags: string[];
  status: 'draft' | 'published' | 'cancelled';
  isActive: boolean;
  isDeleted: boolean;
  organizer?: string;
  maxAttendees?: number;
  registrationRequired: boolean;
  metaTitle?: string;
  metaDescription?: string;
  createdAt: Date;
  updatedAt: Date;
}

const EventSchema = new Schema<IEvent>(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    description: { type: String },
    shortDescription: { type: String },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    registrationDeadline: { type: Date },
    venue: { type: String },
    venueAddress: { type: String },
    isOnline: { type: Boolean, default: false },
    onlineLink: { type: String },
    bannerImage: { type: String },
    gallery: [{ type: String }],
    category: {
      type: String,
      enum: ['conference', 'workshop', 'seminar', 'social', 'agm', 'other'],
    },
    tags: [{ type: String }],
    status: {
      type: String,
      enum: ['draft', 'published', 'cancelled'],
      default: 'draft',
    },
    isActive: { type: Boolean, default: true },
    isDeleted: { type: Boolean, default: false },
    organizer: { type: String },
    maxAttendees: { type: Number },
    registrationRequired: { type: Boolean, default: false },
    metaTitle: { type: String },
    metaDescription: { type: String },
  },
  { timestamps: true }
);

EventSchema.index({ slug: 1 }, { unique: true });
EventSchema.index({ startDate: 1, endDate: 1 });
EventSchema.index({ status: 1, isActive: 1 });
EventSchema.index({ category: 1 });

export const Event =
  mongoose.models.Event || mongoose.model<IEvent>('Event', EventSchema);
