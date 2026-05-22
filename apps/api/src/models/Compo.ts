import { Schema, model, Types, type InferSchemaType, type Model } from 'mongoose';

const sectionSchema = new Schema(
  {
    name: { type: String, required: true },
    color: { type: String, required: true },
    length: { type: Number, required: true },
    description: { type: String, default: '' },
    easyscore: { type: String, default: '' },
  },
  { _id: false },
);

const blackSectionSchema = new Schema(
  {
    name: { type: String, required: true },
    color: { type: String, required: true },
    length: { type: Number, required: true },
    description: { type: String, default: '' },
    easyscore: { type: String, default: '' },
  },
  { _id: false },
);

const compoSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    author: { type: Schema.Types.ObjectId, ref: 'Profile', required: true, index: true },
    date: { type: Date, required: true, default: () => new Date() },
    instrument: {
      type: String,
      enum: ['SINGER', 'DRUMMER', 'GUITARRIST', 'BASSIST', 'PIANIST', 'OTHER'],
    },
    list: { type: [sectionSchema], default: [] },
    blackList: { type: [blackSectionSchema], default: [] },
    public: { type: Boolean, default: false, index: true },
  },
  { timestamps: true },
);

export type CompoDoc = InferSchemaType<typeof compoSchema> & { author: Types.ObjectId };
export const CompoModel: Model<CompoDoc> = model<CompoDoc>('Compo', compoSchema);
