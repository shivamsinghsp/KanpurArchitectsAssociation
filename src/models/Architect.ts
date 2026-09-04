import mongoose, { Schema, Document, Types } from 'mongoose';
import type { VerificationDocumentType } from '@/lib/verificationDocuments';

export interface IVerificationDocument {
  fileId: Types.ObjectId;
  filename: string;
  mimeType: string;
  size: number;
  uploadedAt: Date;
  uploadedBy?: Types.ObjectId;
}

export type IVerificationDocuments = Partial<Record<VerificationDocumentType, IVerificationDocument>>;

export interface IArchitect extends Document {
  name: string;
  slug: string;
  email?: string;
  password?: string;
  phone?: string;
  /** @deprecated Prefer coaNumber + verificationDocuments.coaRegistration */
  coaRegistration?: string;
  coaNumber?: string;
  studio: string;
  officeLocation?: string;
  googleMapsUrl?: string;
  residentialAddress?: string;
  initials: string;
  avatarColor: string;
  coverGradient: string;
  image?: string; // Cloudinary URL
  role: string;
  latestProjectName?: string;
  latestProjectImage?: string; // Cloudinary URL
  experience?: number;
  projects?: number;
  tags?: string[];
  pincode?: string;
  university?: string;
  graduationYear?: string;
  employmentType?: string;
  organizationName?: string;
  dateOfBirth?: string;
  maritalStatus?: string;
  spouseBirthdate?: string;
  children?: { name: string; birthdate?: string }[];

  /** @deprecated Prefer verificationDocuments.aadhar */
  aadhar?: string;
  /** @deprecated Prefer verificationDocuments.panCard */
  panCard?: string;
  /** @deprecated Prefer verificationDocuments.academicDegree */
  academicDegree?: string;
  verificationDocuments?: IVerificationDocuments;
  marriageAnniversary?: string;
  resetPasswordToken?: string;
  resetPasswordExpires?: Date;
  createdAt: Date;
  updatedAt: Date;
  id?: string;
}

const VerificationDocumentSchema = new Schema(
  {
    fileId: { type: Schema.Types.ObjectId, required: true },
    filename: { type: String, required: true },
    mimeType: { type: String, required: true },
    size: { type: Number, required: true },
    uploadedAt: { type: Date, required: true, default: Date.now },
    uploadedBy: { type: Schema.Types.ObjectId },
  },
  { _id: false }
);

const ArchitectSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    email: { type: String },
    password: { type: String },
    phone: { type: String },
    coaRegistration: { type: String },
    coaNumber: { type: String, trim: true },
    studio: { type: String, required: true },
    officeLocation: { type: String },
    googleMapsUrl: { type: String },
    residentialAddress: { type: String },
    initials: { type: String, required: true },
    avatarColor: { type: String, required: true },
    coverGradient: { type: String, required: true },
    image: { type: String },
    role: { type: String, default: 'Member' },
    latestProjectName: { type: String },
    latestProjectImage: { type: String },
    experience: { type: Number },
    projects: { type: Number },
    tags: [{ type: String }],
    pincode: { type: String },
    university: { type: String },
    graduationYear: { type: String },
    employmentType: { type: String, enum: ['Self', 'Private', 'Corporation', 'Government'] },
    organizationName: { type: String },
    dateOfBirth: { type: String },
    maritalStatus: { type: String, enum: ['Single', 'Married'] },
    spouseBirthdate: { type: String },
    children: [{ name: { type: String }, birthdate: { type: String } }],

    aadhar: { type: String },
    panCard: { type: String },
    academicDegree: { type: String },
    verificationDocuments: {
      aadhar: { type: VerificationDocumentSchema, required: false },
      panCard: { type: VerificationDocumentSchema, required: false },
      coaRegistration: { type: VerificationDocumentSchema, required: false },
      academicDegree: { type: VerificationDocumentSchema, required: false },
    },
    marriageAnniversary: { type: String },
    resetPasswordToken: { type: String },
    resetPasswordExpires: { type: Date },
  },
  { timestamps: true }
);

if (mongoose.models.Architect) {
  delete mongoose.models.Architect;
}
export default mongoose.model<IArchitect>('Architect', ArchitectSchema);
