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
    status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
  },
  { timestamps: true }
);

export default mongoose.models.Application || mongoose.model<IApplication>('Application', ApplicationSchema);
