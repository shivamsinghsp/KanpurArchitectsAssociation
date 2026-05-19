import mongoose, { Schema, Document } from 'mongoose';

export interface IArchitect extends Document {
  name: string;
  slug: string;
  phone: string;
  email?: string;
  profileImage?: string;
  blurDataURL?: string;
  designation?: string;
  specializations: string[];
  experience?: number;
  licenseNumber?: string;
  about?: string;
  company?: {
    name?: string;
    logo?: string;
    website?: string;
    established?: number;
  };
  office?: {
    address?: string;
    city?: string;
    state?: string;
    pincode?: string;
    location?: {
      type: 'Point';
      coordinates: number[];
    };
  };
  gallery: { url: string; caption?: string; order?: number }[];
  projects: {
    title?: string;
    description?: string;
    images: string[];
    category?: string;
  }[];
  social?: {
    website?: string;
    linkedin?: string;
    instagram?: string;
    facebook?: string;
  };
  isFeatured: boolean;
  isActive: boolean;
  isDeleted: boolean;
  displayOrder: number;
  membershipType: 'regular' | 'premium' | 'life';
  memberSince?: Date;
  membershipExpiry?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const ArchitectSchema = new Schema<IArchitect>(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    phone: { type: String, required: true },
    email: { type: String },
    profileImage: { type: String },
    blurDataURL: { type: String },
    designation: { type: String },
    specializations: [{ type: String }],
    experience: { type: Number },
    licenseNumber: { type: String },
    about: { type: String },
    company: {
      name: { type: String },
      logo: { type: String },
      website: { type: String },
      established: { type: Number },
    },
    office: {
      address: { type: String },
      city: { type: String },
      state: { type: String },
      pincode: { type: String },
      location: {
        type: { type: String, enum: ['Point'], default: 'Point' },
        coordinates: { type: [Number] },
      },
    },
    gallery: [
      {
        url: { type: String },
        caption: { type: String },
        order: { type: Number },
      },
    ],
    projects: [
      {
        title: { type: String },
        description: { type: String },
        images: [{ type: String }],
        category: { type: String },
      },
    ],
    social: {
      website: { type: String },
      linkedin: { type: String },
      instagram: { type: String },
      facebook: { type: String },
    },
    isFeatured: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
    isDeleted: { type: Boolean, default: false },
    displayOrder: { type: Number, default: 0 },
    membershipType: {
      type: String,
      enum: ['regular', 'premium', 'life'],
      default: 'regular',
    },
    memberSince: { type: Date },
    membershipExpiry: { type: Date },
  },
  { timestamps: true }
);

ArchitectSchema.index({ slug: 1 }, { unique: true });
ArchitectSchema.index({ name: 'text', 'office.city': 'text', 'company.name': 'text' });
ArchitectSchema.index({ 'office.location': '2dsphere' });
ArchitectSchema.index({ isActive: 1, isDeleted: 1 });
ArchitectSchema.index({ isFeatured: -1, displayOrder: 1 });

export const Architect =
  mongoose.models.Architect || mongoose.model<IArchitect>('Architect', ArchitectSchema);
