import axios from 'axios';
import type { Project, User, ApiResponse, PaginatedResponse } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth
export const authApi = {
  login: (email: string, password: string) =>
    api.post<ApiResponse<{ token: string; user: User }>>('/auth/login', { email, password }),
  register: (name: string, email: string, password: string) =>
    api.post<ApiResponse<{ token: string; user: User }>>('/auth/register', { name, email, password }),
  logout: () => api.post('/auth/logout'),
  getProfile: () => api.get<ApiResponse<User>>('/auth/profile'),
};

// Projects
export const projectsApi = {
  list: (params?: { filter?: string; search?: string; page?: number }) =>
    api.get<PaginatedResponse<Project>>('/projects', { params }),
  get: (id: string) => api.get<ApiResponse<Project>>(`/projects/${id}`),
  create: (data: { title: string; description?: string; template?: string }) =>
    api.post<ApiResponse<Project>>('/projects', data),
  update: (id: string, data: Partial<Project>) =>
    api.put<ApiResponse<Project>>(`/projects/${id}`, data),
  delete: (id: string) => api.delete(`/projects/${id}`),
  archive: (id: string) => api.patch<ApiResponse<Project>>(`/projects/${id}/archive`),
  restore: (id: string) => api.patch<ApiResponse<Project>>(`/projects/${id}/restore`),
  duplicate: (id: string) => api.post<ApiResponse<Project>>(`/projects/${id}/duplicate`),
  star: (id: string) => api.patch<ApiResponse<Project>>(`/projects/${id}/star`),
  share: (id: string, email: string, permission: 'read' | 'write') =>
    api.post<ApiResponse<Project>>(`/projects/${id}/collaborators`, { email, permission }),
  removeCollaborator: (id: string, userId: string) =>
    api.delete(`/projects/${id}/collaborators/${userId}`),
};

export default api;
