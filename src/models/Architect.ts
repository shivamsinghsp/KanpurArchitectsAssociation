import mongoose, { Schema, Document } from 'mongoose';

export interface IArchitect extends Document {
  name: string;
  email?: string;
  phone?: string;
  coaRegistration?: string;
  studio: string;
  officeLocation?: string;
  tags: string[];
  rating: number;
  experience: number;
  projects: number;
  initials: string;
  avatarColor: string;
  coverGradient: string;
  image?: string; // Cloudinary URL
  quote?: string;
  role: string; // 'President', 'General Secretary', 'Member'
}

const ArchitectSchema: Schema = new Schema({
  name: { type: String, required: true },
  email: { type: String },
  phone: { type: String },
  coaRegistration: { type: String },
  studio: { type: String, required: true },
  officeLocation: { type: String },
  tags: [{ type: String }],
  rating: { type: Number, default: 0 },
  experience: { type: Number, default: 0 },
  projects: { type: Number, default: 0 },
  initials: { type: String, required: true },
  avatarColor: { type: String, required: true },
  coverGradient: { type: String, required: true },
  image: { type: String },
  quote: { type: String },
  role: { type: String, default: 'Member' },
}, { timestamps: true });

export default mongoose.models.Architect || mongoose.model<IArchitect>('Architect', ArchitectSchema);
