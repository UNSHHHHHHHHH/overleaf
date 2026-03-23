import React, { useState } from 'react';
import { Plus, FolderOpen } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';
import ProjectGrid from '../components/dashboard/ProjectGrid';
import ProjectList from '../components/dashboard/ProjectList';
import CreateProjectModal from '../components/dashboard/CreateProjectModal';
import ViewToggle from '../components/dashboard/ViewToggle';
import ConfirmDialog from '../components/common/ConfirmDialog';
import LoadingSkeleton from '../components/common/LoadingSkeleton';
import { useAuth } from '../hooks/useAuth';
import { useProjects } from '../hooks/useProjects';
import { useNotifications } from '../hooks/useNotifications';
import type { Project } from '../types';

const filterLabels: Record<string, string> = {
  all: 'All Projects',
  starred: 'Starred',
  shared: 'Shared with me',
  archived: 'Archived',
  trash: 'Trash',
};

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const {
    projects,
    filter,
    setFilter,
    searchQuery,
    setSearchQuery,
    viewMode,
    setViewMode,
    isLoading,
    error,
    createProject,
    deleteProject,
    archiveProject,
    duplicateProject,
    starProject,
  } = useProjects();
  const { notifications, unreadCount, markAsRead, markAllAsRead, clearNotification, addNotification } =
    useNotifications();

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);

  if (!user) return null;

  const handleCreate = async (data: { title: string; description?: string; template?: string }) => {
    await createProject(data);
    addNotification({ type: 'success', title: 'Project Created', message: `"${data.title}" was created successfully.` });
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    await deleteProject(deleteTarget);
    setDeleteTarget(null);
    addNotification({ type: 'info', title: 'Project Deleted', message: 'The project has been moved to trash.' });
  };

  const handleShare = (project: Project) => {
    addNotification({ type: 'info', title: 'Share', message: `Sharing "${project.title}" - feature coming soon!` });
  };

  const handleOpen = (id: string) => {
    navigate(`/editor/${id}`);
  };

  return (
    <MainLayout
      user={user}
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
      notifications={notifications}
      unreadCount={unreadCount}
      onMarkAsRead={markAsRead}
      onMarkAllAsRead={markAllAsRead}
      onClearNotification={clearNotification}
      onLogout={logout}
      currentFilter={filter}
      onFilterChange={setFilter}
    >
      <div className="max-w-7xl mx-auto space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold text-gray-900">{filterLabels[filter] || 'Projects'}</h1>
            {!isLoading && (
              <p className="text-sm text-gray-500 mt-0.5">
                {projects.length} project{projects.length !== 1 ? 's' : ''}
              </p>
            )}
          </div>
          <div className="flex items-center gap-2">
            <ViewToggle mode={viewMode} onChange={setViewMode} />
            <button onClick={() => setIsCreateModalOpen(true)} className="btn-primary flex items-center gap-2 text-sm">
              <Plus className="w-4 h-4" />
              New Project
            </button>
          </div>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
            {error}
          </div>
        )}

        {isLoading ? (
          <LoadingSkeleton count={8} type={viewMode === 'list' ? 'row' : 'card'} />
        ) : projects.length === 0 ? (
          <div className="text-center py-16 px-4">
            <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <FolderOpen className="w-8 h-8 text-gray-400" />
            </div>
            <h2 className="text-lg font-semibold text-gray-700 mb-2">No projects found</h2>
            <p className="text-gray-500 text-sm mb-5 max-w-sm mx-auto">
              {searchQuery
                ? `No projects match "${searchQuery}". Try a different search.`
                : 'Get started by creating your first LaTeX project.'}
            </p>
            {!searchQuery && (
              <button onClick={() => setIsCreateModalOpen(true)} className="btn-primary inline-flex items-center gap-2">
                <Plus className="w-4 h-4" />
                Create your first project
              </button>
            )}
          </div>
        ) : viewMode === 'grid' ? (
          <ProjectGrid
            projects={projects}
            onStar={starProject}
            onShare={handleShare}
            onDuplicate={duplicateProject}
            onArchive={archiveProject}
            onDelete={setDeleteTarget}
            onOpen={handleOpen}
          />
        ) : (
          <ProjectList
            projects={projects}
            onStar={starProject}
            onShare={handleShare}
            onDuplicate={duplicateProject}
            onArchive={archiveProject}
            onDelete={setDeleteTarget}
            onOpen={handleOpen}
          />
        )}
      </div>

      <CreateProjectModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onCreate={handleCreate}
      />

      <ConfirmDialog
        isOpen={!!deleteTarget}
        title="Delete Project"
        message="Are you sure you want to delete this project? This action cannot be undone."
        confirmLabel="Delete"
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </MainLayout>
  );
};

export default Dashboard;
