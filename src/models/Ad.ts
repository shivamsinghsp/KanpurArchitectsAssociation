import mongoose, { Schema, Document } from 'mongoose';

export interface IAd extends Document {
  title: string;
  subtitle: string;
  brand: string;
  image: string;
  placements: string[]; // e.g. ['homepage', 'membership', 'events']
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  id?: string;
}

const AdSchema: Schema = new Schema(
  {
    title: { type: String, required: true },
    subtitle: { type: String, required: true },
    brand: { type: String, required: true },
    image: { type: String, required: true },
    placements: { 
      type: [String], 
      required: true,
      enum: ['homepage', 'membership', 'events'] 
    },
    isActive: { type: Boolean, default: true },
  },
  {
    timestamps: true,
  }
);

// Fix for Next.js hot-reloading with Mongoose
if (mongoose.models.Ad) {
  delete mongoose.models.Ad;
}

export default mongoose.model<IAd>('Ad', AdSchema);
