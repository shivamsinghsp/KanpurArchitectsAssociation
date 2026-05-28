import mongoose, { Schema, Document } from 'mongoose';

export interface IEvent extends Document {
  slug: string;
  title: string;
  date: Date;
  venue: string;
  time: string;
  organizer: string;
  category: 'Workshop' | 'Exhibition' | 'Competition' | 'Meetup' | 'Conference';
  gradient: string;
  coverImage?: string;
  gallery?: string[];
  description?: string;
  schedule?: { time: string; activity: string }[];
  createdAt: Date;
  updatedAt: Date;
  id?: string;
}

const EventSchema: Schema = new Schema({
  slug: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  date: { type: Date, required: true },
  venue: { type: String, required: true },
  time: { type: String, required: true },
  organizer: { type: String, required: true },
  category: { 
    type: String, 
    enum: ['Workshop', 'Exhibition', 'Competition', 'Meetup', 'Conference'],
    required: true 
  },
  gradient: { type: String, required: true },
  coverImage: { type: String },
  gallery: [{ type: String }],
  description: { type: String },
  schedule: [{
    time: { type: String, required: true },
    activity: { type: String, required: true }
  }]
}, { timestamps: true });

// Fix for Next.js hot-reloading with Mongoose
if (mongoose.models.Event) {
  delete mongoose.models.Event;
}

export default mongoose.model<IEvent>('Event', EventSchema);
