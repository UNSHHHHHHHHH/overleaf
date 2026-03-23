export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  createdAt: string;
}

export interface Collaborator {
  userId: string;
  email: string;
  name: string;
  permission: 'read' | 'write' | 'owner';
  joinedAt: string;
}

export interface Project {
  id: string;
  title: string;
  description?: string;
  owner: User;
  collaborators: Collaborator[];
  status: 'active' | 'archived' | 'deleted';
  isStarred: boolean;
  isShared: boolean;
  template?: string;
  lastModified: string;
  createdAt: string;
  tags?: string[];
}

export interface Notification {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error';
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export type ViewMode = 'grid' | 'list';

export type ProjectFilter = 'all' | 'starred' | 'shared' | 'archived' | 'trash';

export interface ProjectsState {
  projects: Project[];
  filter: ProjectFilter;
  searchQuery: string;
  viewMode: ViewMode;
  isLoading: boolean;
  error: string | null;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
