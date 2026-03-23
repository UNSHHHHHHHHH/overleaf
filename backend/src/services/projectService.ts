import { Project, IProject } from '../models/Project';
import { DocumentModel } from '../models/Document';
import { User } from '../models/User';
import { createError } from '../middleware/errorHandler';
import { Types } from 'mongoose';

const formatProject = (p: IProject, userId: string) => ({
  id: p._id.toString(),
  title: p.title,
  description: p.description,
  owner: { id: p.owner.toString() },
  collaborators: p.collaborators.map((c) => ({
    userId: c.userId.toString(),
    email: c.email,
    name: c.name,
    permission: c.permission,
    joinedAt: c.joinedAt.toISOString(),
  })),
  status: p.status,
  isStarred: p.isStarred,
  isShared: p.collaborators.some((c) => c.userId.toString() === userId),
  template: p.template,
  tags: p.tags,
  lastModified: p.updatedAt.toISOString(),
  createdAt: p.createdAt.toISOString(),
});

export const listProjects = async (userId: string, filter: string, search: string) => {
  const query: Record<string, unknown> = {};

  if (filter === 'shared') {
    query['collaborators.userId'] = new Types.ObjectId(userId);
  } else {
    query.owner = new Types.ObjectId(userId);
    if (filter === 'starred') { query.status = 'active'; query.isStarred = true; }
    else if (filter === 'archived') { query.status = 'archived'; }
    else if (filter === 'trash') { query.status = 'deleted'; }
    else { query.status = 'active'; }
  }

  if (search) {
    query.title = { $regex: search, $options: 'i' };
  }

  const projects = await Project.find(query).sort({ updatedAt: -1 });
  return projects.map((p) => formatProject(p, userId));
};

export const createProject = async (
  userId: string,
  data: { title: string; description?: string; template?: string }
) => {
  const project = await Project.create({ ...data, owner: userId });
  await DocumentModel.create({
    projectId: project._id,
    name: 'main.tex',
    content: data.template ? `% Template: ${data.template}\n\\documentclass{article}\n\\begin{document}\n\n\\end{document}` : `\\documentclass{article}\n\\begin{document}\n\nHello, World!\n\n\\end{document}`,
    isMain: true,
  });
  return formatProject(project, userId);
};

export const getProject = async (projectId: string, userId: string) => {
  const project = await Project.findById(projectId);
  if (!project) throw createError('Project not found', 404);
  const isOwner = project.owner.toString() === userId;
  const isCollaborator = project.collaborators.some((c) => c.userId.toString() === userId);
  if (!isOwner && !isCollaborator) throw createError('Access denied', 403);
  return formatProject(project, userId);
};

export const updateProject = async (projectId: string, userId: string, data: Partial<IProject>) => {
  const project = await Project.findOneAndUpdate(
    { _id: projectId, owner: userId },
    data,
    { new: true }
  );
  if (!project) throw createError('Project not found or access denied', 404);
  return formatProject(project, userId);
};

export const deleteProject = async (projectId: string, userId: string) => {
  const project = await Project.findOneAndUpdate(
    { _id: projectId, owner: userId },
    { status: 'deleted' },
    { new: true }
  );
  if (!project) throw createError('Project not found or access denied', 404);
};

export const archiveProject = async (projectId: string, userId: string) => {
  const project = await Project.findOneAndUpdate(
    { _id: projectId, owner: userId },
    { status: 'archived' },
    { new: true }
  );
  if (!project) throw createError('Project not found or access denied', 404);
  return formatProject(project, userId);
};

export const restoreProject = async (projectId: string, userId: string) => {
  const project = await Project.findOneAndUpdate(
    { _id: projectId, owner: userId, status: { $in: ['archived', 'deleted'] } },
    { status: 'active' },
    { new: true }
  );
  if (!project) throw createError('Project not found or access denied', 404);
  return formatProject(project, userId);
};

export const duplicateProject = async (projectId: string, userId: string) => {
  const original = await Project.findById(projectId);
  if (!original) throw createError('Project not found', 404);
  const copy = await Project.create({
    title: `${original.title} (copy)`,
    description: original.description,
    owner: userId,
    template: original.template,
    tags: original.tags,
  });
  const docs = await DocumentModel.find({ projectId });
  await DocumentModel.insertMany(docs.map((d) => ({ projectId: copy._id, name: d.name, content: d.content, isMain: d.isMain })));
  return formatProject(copy, userId);
};

export const toggleStar = async (projectId: string, userId: string) => {
  const project = await Project.findOne({ _id: projectId, owner: userId });
  if (!project) throw createError('Project not found', 404);
  project.isStarred = !project.isStarred;
  await project.save();
  return formatProject(project, userId);
};

export const addCollaborator = async (projectId: string, ownerId: string, email: string, permission: 'read' | 'write') => {
  const project = await Project.findOne({ _id: projectId, owner: ownerId });
  if (!project) throw createError('Project not found or access denied', 404);

  const user = await User.findOne({ email });
  if (!user) throw createError('User not found with this email', 404);
  if (user._id.toString() === ownerId) throw createError('Cannot add yourself', 400);

  const exists = project.collaborators.some((c) => c.userId.toString() === user._id.toString());
  if (exists) throw createError('User is already a collaborator', 409);

  project.collaborators.push({
    userId: user._id as Types.ObjectId,
    email: user.email,
    name: user.name,
    permission,
    joinedAt: new Date(),
  });
  await project.save();
  return formatProject(project, ownerId);
};

export const removeCollaborator = async (projectId: string, ownerId: string, collaboratorId: string) => {
  const project = await Project.findOne({ _id: projectId, owner: ownerId });
  if (!project) throw createError('Project not found or access denied', 404);
  project.collaborators = project.collaborators.filter((c) => c.userId.toString() !== collaboratorId);
  await project.save();
  return formatProject(project, ownerId);
};
