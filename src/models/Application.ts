import mongoose, { Schema, Document } from 'mongoose';

export interface IApplication extends Document {
  name: string;
  email: string;
  phone: string;
  coaRegistration: string;
  firmName?: string;
  officeLocation: string;
  summary?: string;
  image?: string;
  experience?: number;
  projects?: number;
  tags?: string[];
  latestProjectName?: string;
  latestProjectImage?: string;
  pincode?: string;
  university?: string;
  graduationYear?: string;
  employmentType?: string;
  organizationName?: string;
  dateOfBirth?: string;
  maritalStatus?: string;
  children?: string[];
  marksheet?: string;
  aadhar?: string;
  panCard?: string;
  marriageAnniversary?: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: Date;
}

const ApplicationSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    coaRegistration: { type: String, required: true },
    firmName: { type: String },
    officeLocation: { type: String, required: true },
    summary: { type: String },
    image: { type: String },
    experience: { type: Number, default: 0 },
    projects: { type: Number, default: 0 },
    tags: [{ type: String }],
    latestProjectName: { type: String },
    latestProjectImage: { type: String },
    pincode: { type: String },
    university: { type: String },
    graduationYear: { type: String },
    employmentType: { type: String, enum: ['Self', 'Private', 'Corporation', 'Government'] },
    organizationName: { type: String },
    dateOfBirth: { type: String },
    maritalStatus: { type: String, enum: ['Single', 'Married'] },
    children: [{ type: String }],
    marksheet: { type: String },
    aadhar: { type: String },
    panCard: { type: String },
    marriageAnniversary: { type: String },
    status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
  },
  { timestamps: true }
);

export default mongoose.models.Application || mongoose.model<IApplication>('Application', ApplicationSchema);
