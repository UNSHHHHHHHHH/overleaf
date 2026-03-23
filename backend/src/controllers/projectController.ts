import { Response, NextFunction } from 'express';
import { AuthRequest } from '../middleware/auth';
import * as projectService from '../services/projectService';

export const listProjects = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { filter = 'all', search = '' } = req.query as { filter?: string; search?: string };
    const projects = await projectService.listProjects(req.userId!, filter, search);
    res.json({ data: projects, total: projects.length, page: 1, limit: 100, totalPages: 1 });
  } catch (error) {
    next(error);
  }
};

export const getProject = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const project = await projectService.getProject(req.params.id, req.userId!);
    res.json({ success: true, data: project });
  } catch (error) {
    next(error);
  }
};

export const createProject = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { title, description, template } = req.body as { title: string; description?: string; template?: string };
    if (!title?.trim()) { res.status(400).json({ success: false, message: 'Title is required' }); return; }
    const project = await projectService.createProject(req.userId!, { title, description, template });
    res.status(201).json({ success: true, data: project });
  } catch (error) {
    next(error);
  }
};

export const updateProject = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const project = await projectService.updateProject(req.params.id, req.userId!, req.body);
    res.json({ success: true, data: project });
  } catch (error) {
    next(error);
  }
};

export const deleteProject = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    await projectService.deleteProject(req.params.id, req.userId!);
    res.json({ success: true, message: 'Project deleted' });
  } catch (error) {
    next(error);
  }
};

export const archiveProject = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const project = await projectService.archiveProject(req.params.id, req.userId!);
    res.json({ success: true, data: project });
  } catch (error) {
    next(error);
  }
};

export const restoreProject = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const project = await projectService.restoreProject(req.params.id, req.userId!);
    res.json({ success: true, data: project });
  } catch (error) {
    next(error);
  }
};

export const duplicateProject = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const project = await projectService.duplicateProject(req.params.id, req.userId!);
    res.status(201).json({ success: true, data: project });
  } catch (error) {
    next(error);
  }
};

export const starProject = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const project = await projectService.toggleStar(req.params.id, req.userId!);
    res.json({ success: true, data: project });
  } catch (error) {
    next(error);
  }
};

export const addCollaborator = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { email, permission } = req.body as { email: string; permission: 'read' | 'write' };
    const project = await projectService.addCollaborator(req.params.id, req.userId!, email, permission);
    res.json({ success: true, data: project });
  } catch (error) {
    next(error);
  }
};

export const removeCollaborator = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const project = await projectService.removeCollaborator(req.params.id, req.userId!, req.params.userId);
    res.json({ success: true, data: project });
  } catch (error) {
    next(error);
  }
};
