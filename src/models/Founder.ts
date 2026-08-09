import mongoose, { Schema, Document } from 'mongoose';

export type FounderSlot = 1 | 2 | 3;

export interface IFounder extends Document {
  name: string;
  designation: string;
  image: string;
  slot: FounderSlot;
  createdAt: Date;
  updatedAt: Date;
  id?: string;
}

const FounderSchema: Schema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    designation: { type: String, required: true, trim: true },
    image: { type: String, required: true },
    slot: {
      type: Number,
      required: true,
      enum: [1, 2, 3],
      unique: true,
    },
  },
  { timestamps: true }
);

// Fix for Next.js hot-reloading with Mongoose
if (mongoose.models.Founder) {
  delete mongoose.models.Founder;
}

export default mongoose.model<IFounder>('Founder', FounderSchema);
