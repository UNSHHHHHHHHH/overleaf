import { useState, useEffect, useCallback } from 'react';
import { projectsApi } from '../services/api';
import type { Project, ProjectFilter, ViewMode } from '../types';

export const useProjects = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [filter, setFilter] = useState<ProjectFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchProjects = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await projectsApi.list({ filter, search: searchQuery });
      setProjects(res.data.data);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to load projects';
      setError(msg);
    } finally {
      setIsLoading(false);
    }
  }, [filter, searchQuery]);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  const createProject = useCallback(async (data: { title: string; description?: string; template?: string }) => {
    const res = await projectsApi.create(data);
    setProjects((prev) => [res.data.data, ...prev]);
    return res.data.data;
  }, []);

  const deleteProject = useCallback(async (id: string) => {
    await projectsApi.delete(id);
    setProjects((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const archiveProject = useCallback(async (id: string) => {
    const res = await projectsApi.archive(id);
    setProjects((prev) => prev.map((p) => (p.id === id ? res.data.data : p)));
  }, []);

  const restoreProject = useCallback(async (id: string) => {
    const res = await projectsApi.restore(id);
    setProjects((prev) => prev.map((p) => (p.id === id ? res.data.data : p)));
  }, []);

  const duplicateProject = useCallback(async (id: string) => {
    const res = await projectsApi.duplicate(id);
    setProjects((prev) => [res.data.data, ...prev]);
    return res.data.data;
  }, []);

  const starProject = useCallback(async (id: string) => {
    const res = await projectsApi.star(id);
    setProjects((prev) => prev.map((p) => (p.id === id ? res.data.data : p)));
  }, []);

  return {
    projects,
    filter,
    setFilter,
    searchQuery,
    setSearchQuery,
    viewMode,
    setViewMode,
    isLoading,
    error,
    fetchProjects,
    createProject,
    deleteProject,
    archiveProject,
    restoreProject,
    duplicateProject,
    starProject,
  };
};
