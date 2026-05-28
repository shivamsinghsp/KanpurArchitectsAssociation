import mongoose, { Schema, Document } from 'mongoose';

export interface IFounder extends Document {
  name: string;
  designation: string;
  image: string;
  linkedin?: string;
  twitter?: string;
  order: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  id?: string;
}

const FounderSchema: Schema = new Schema({
  name: { type: String, required: true },
  designation: { type: String, required: true },
  image: { type: String, required: true },
  linkedin: { type: String },
  twitter: { type: String },
  order: { type: Number, default: 0 },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

// Fix for Next.js hot-reloading with Mongoose
if (mongoose.models.Founder) {
  delete mongoose.models.Founder;
}

export default mongoose.model<IFounder>('Founder', FounderSchema);
