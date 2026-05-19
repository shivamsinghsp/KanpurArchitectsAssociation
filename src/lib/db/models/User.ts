import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
  phone: string;
  name?: string;
  email?: string;
  role: 'user' | 'architect';
  architectId?: mongoose.Types.ObjectId;
  isActive: boolean;
  isDeleted: boolean;
  lastLoginAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    phone: { type: String, required: true, unique: true },
    name: { type: String },
    email: { type: String },
    role: { type: String, enum: ['user', 'architect'], default: 'user' },
    architectId: { type: Schema.Types.ObjectId, ref: 'Architect' },
    isActive: { type: Boolean, default: true },
    isDeleted: { type: Boolean, default: false },
    lastLoginAt: { type: Date },
  },
  { timestamps: true }
);

UserSchema.index({ phone: 1 }, { unique: true });
UserSchema.index({ role: 1 });

export const User = mongoose.models.User || mongoose.model<IUser>('User', UserSchema);
