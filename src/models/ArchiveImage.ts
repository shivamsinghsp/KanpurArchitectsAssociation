import mongoose, { Schema, Document } from 'mongoose';

export interface IArchiveImage extends Document {
  imageUrl: string;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

const ArchiveImageSchema: Schema = new Schema(
  {
    imageUrl: { type: String, required: true },
    order: { type: Number, required: true, default: 0, index: true },
  },
  { timestamps: true }
);

if (mongoose.models.ArchiveImage) {
  delete mongoose.models.ArchiveImage;
}

export default mongoose.model<IArchiveImage>('ArchiveImage', ArchiveImageSchema);
