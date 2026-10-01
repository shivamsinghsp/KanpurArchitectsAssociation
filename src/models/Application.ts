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

export interface IApplication extends Document {
  name: string;
  email: string;
  phone: string;
  /** @deprecated Prefer coaNumber + verificationDocuments.coaRegistration */
  coaRegistration?: string;
  coaNumber: string;
  firmName?: string;
  officeLocation: string;
  googleMapsUrl?: string;
  residentialAddress?: string;
  image?: string;
  latestProjectName?: string;
  latestProjectImage?: string;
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
  role?: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: Date;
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

const ApplicationSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    coaRegistration: { type: String, default: '' },
    coaNumber: { type: String, required: true, trim: true },
    firmName: { type: String },
    officeLocation: { type: String, required: true },
    googleMapsUrl: { type: String },
    residentialAddress: { type: String },
    image: { type: String },
    latestProjectName: { type: String },
    latestProjectImage: { type: String },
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
    role: { type: String, default: "Member" },
    status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
  },
  { timestamps: true }
);

if (mongoose.models.Application) {
  delete mongoose.models.Application;
}
export default mongoose.model<IApplication>('Application', ApplicationSchema);
