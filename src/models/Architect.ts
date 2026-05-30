import mongoose, { Schema, Document } from 'mongoose';

export interface IArchitect extends Document {
  name: string;
  email?: string;
  password?: string;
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
  latestProjectName?: string;
  latestProjectImage?: string; // Cloudinary URL
  createdAt: Date;
  updatedAt: Date;
  id?: string;
}

const ArchitectSchema: Schema = new Schema({
  name: { type: String, required: true },
  email: { type: String },
  password: { type: String },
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
  latestProjectName: { type: String },
  latestProjectImage: { type: String },
}, { timestamps: true });

// Fix for Next.js hot-reloading with Mongoose
if (mongoose.models.Architect) {
  delete mongoose.models.Architect;
}

export default mongoose.model<IArchitect>('Architect', ArchitectSchema);
