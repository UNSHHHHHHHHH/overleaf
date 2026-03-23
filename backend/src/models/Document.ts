import { Schema, model, Document as MongoDocument, Types } from 'mongoose';

export interface IDocument extends MongoDocument {
  projectId: Types.ObjectId;
  name: string;
  content: string;
  isMain: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const DocumentSchema = new Schema<IDocument>(
  {
    projectId: { type: Schema.Types.ObjectId, ref: 'Project', required: true },
    name: { type: String, required: true, trim: true },
    content: { type: String, default: '' },
    isMain: { type: Boolean, default: false },
  },
  { timestamps: true }
);

DocumentSchema.index({ projectId: 1 });

export const DocumentModel = model<IDocument>('Document', DocumentSchema);
