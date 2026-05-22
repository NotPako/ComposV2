import { Schema, model, type InferSchemaType, type Model } from 'mongoose';

const profileSchema = new Schema(
  {
    username: { type: String, required: true, unique: true, trim: true, index: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    instrument: {
      type: String,
      enum: ['SINGER', 'DRUMMER', 'GUITARRIST', 'BASSIST', 'PIANIST', 'OTHER'],
    },
    avatar: { type: String },
  },
  { timestamps: true },
);

export type ProfileDoc = InferSchemaType<typeof profileSchema>;
export const ProfileModel: Model<ProfileDoc> = model<ProfileDoc>('Profile', profileSchema);
