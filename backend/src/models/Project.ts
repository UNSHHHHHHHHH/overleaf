import { Schema, model, Document, Types } from 'mongoose';

export interface ICollaborator {
  userId: Types.ObjectId;
  email: string;
  name: string;
  permission: 'read' | 'write' | 'owner';
  joinedAt: Date;
}

export interface IProject extends Document {
  title: string;
  description?: string;
  owner: Types.ObjectId;
  collaborators: ICollaborator[];
  status: 'active' | 'archived' | 'deleted';
  isStarred: boolean;
  template?: string;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

const CollaboratorSchema = new Schema<ICollaborator>({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  email: { type: String, required: true },
  name: { type: String, required: true },
  permission: { type: String, enum: ['read', 'write', 'owner'], default: 'write' },
  joinedAt: { type: Date, default: Date.now },
});

const ProjectSchema = new Schema<IProject>(
  {
    title: { type: String, required: true, trim: true, maxlength: 200 },
    description: { type: String, trim: true, maxlength: 500 },
    owner: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    collaborators: [CollaboratorSchema],
    status: { type: String, enum: ['active', 'archived', 'deleted'], default: 'active' },
    isStarred: { type: Boolean, default: false },
    template: { type: String },
    tags: [{ type: String }],
  },
  { timestamps: true }
);

ProjectSchema.index({ owner: 1, status: 1 });
ProjectSchema.index({ 'collaborators.userId': 1 });

export const Project = model<IProject>('Project', ProjectSchema);
