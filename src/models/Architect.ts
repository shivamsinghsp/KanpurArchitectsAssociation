import mongoose, { Schema, Document } from 'mongoose';

export interface IArchitect extends Document {
  name: string;
  slug: string;
  email?: string;
  password?: string;
  phone?: string;
  coaRegistration?: string;
  coaNumber?: string;
  studio: string;
  officeLocation?: string;
  residentialAddress?: string;
  initials: string;
  avatarColor: string;
  coverGradient: string;
  image?: string; // Cloudinary URL
  role: string; // 'President', 'General Secretary', 'Member'
  latestProjectName?: string;
  latestProjectImage?: string; // Cloudinary URL
  experience?: number;
  projects?: number;
  tags?: string[];
  pincode?: string;
  university?: string;
  graduationYear?: string;
  employmentType?: string;
  organizationName?: string;
  dateOfBirth?: string;
  maritalStatus?: string;
  spouseBirthdate?: string;
  children?: { name: string; birthdate?: string }[];

  aadhar?: string;
  panCard?: string;
  academicDegree?: string;
  marriageAnniversary?: string;
  resetPasswordToken?: string;
  resetPasswordExpires?: Date;
  createdAt: Date;
  updatedAt: Date;
  id?: string;
}

const ArchitectSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    email: { type: String },
    password: { type: String },
    phone: { type: String },
    coaRegistration: { type: String },
    coaNumber: { type: String },
    studio: { type: String, required: true },
    officeLocation: { type: String },
    residentialAddress: { type: String },
    initials: { type: String, required: true },
    avatarColor: { type: String, required: true },
    coverGradient: { type: String, required: true },
    image: { type: String },
    role: { type: String, default: 'Member' },
    latestProjectName: { type: String },
    latestProjectImage: { type: String },
    experience: { type: Number },
    projects: { type: Number },
    tags: [{ type: String }],
    pincode: { type: String },
    university: { type: String },
    graduationYear: { type: String },
    employmentType: { type: String, enum: ['Self', 'Private', 'Corporation', 'Government'] },
    organizationName: { type: String },
    dateOfBirth: { type: String },
    maritalStatus: { type: String, enum: ['Single', 'Married'] },
    spouseBirthdate: { type: String },
    children: [{ name: { type: String }, birthdate: { type: String } }],

    aadhar: { type: String },
    panCard: { type: String },
    academicDegree: { type: String },
    marriageAnniversary: { type: String },
    resetPasswordToken: { type: String },
    resetPasswordExpires: { type: Date },
  },
  { timestamps: true }
);

if (mongoose.models.Architect) {
  delete mongoose.models.Architect;
}
export default mongoose.model<IArchitect>('Architect', ArchitectSchema);
