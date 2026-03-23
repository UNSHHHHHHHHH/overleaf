import React, { useState } from 'react';
import { Star, Share2, Copy, Archive, Trash2, MoreVertical, FileText, Users, Clock } from 'lucide-react';
import type { Project } from '../../types';

interface ProjectCardProps {
  project: Project;
  onStar: (id: string) => void;
  onShare: (project: Project) => void;
  onDuplicate: (id: string) => void;
  onArchive: (id: string) => void;
  onDelete: (id: string) => void;
  onOpen: (id: string) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onStar,
  onShare,
  onDuplicate,
  onArchive,
  onDelete,
  onOpen,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    const now = new Date();
    const diff = now.getTime() - d.getTime();
    const days = Math.floor(diff / 86400000);
    if (days === 0) return 'Today';
    if (days === 1) return 'Yesterday';
    if (days < 7) return `${days}d ago`;
    return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  };

  return (
    <div className="card group relative flex flex-col overflow-hidden">
      <div
        className="h-36 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center cursor-pointer"
        onClick={() => onOpen(project.id)}
      >
        <FileText className="w-12 h-12 text-gray-400 group-hover:text-green-500 transition-colors" />
      </div>

      <div className="p-3 flex flex-col gap-2">
        <div className="flex items-start justify-between gap-2">
          <button
            className="text-sm font-medium text-gray-900 hover:text-green-600 transition-colors text-left line-clamp-2 flex-1"
            onClick={() => onOpen(project.id)}
          >
            {project.title}
          </button>
          <div className="flex items-center gap-1 flex-shrink-0">
            <button
              onClick={() => onStar(project.id)}
              className={`p-1 rounded hover:bg-gray-100 transition-colors ${project.isStarred ? 'text-yellow-400' : 'text-gray-300 hover:text-yellow-400'}`}
              title={project.isStarred ? 'Unstar' : 'Star'}
            >
              <Star className={`w-4 h-4 ${project.isStarred ? 'fill-current' : ''}`} />
            </button>
            <div className="relative">
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="p-1 rounded hover:bg-gray-100 transition-colors text-gray-400 hover:text-gray-600"
              >
                <MoreVertical className="w-4 h-4" />
              </button>
              {menuOpen && (
                <div className="absolute right-0 top-full mt-1 w-44 bg-white rounded-lg shadow-lg border border-gray-200 z-10 py-1">
                  {[
                    { icon: Share2, label: 'Share', action: () => { onShare(project); setMenuOpen(false); } },
                    { icon: Copy, label: 'Duplicate', action: () => { onDuplicate(project.id); setMenuOpen(false); } },
                    { icon: Archive, label: 'Archive', action: () => { onArchive(project.id); setMenuOpen(false); } },
                    { icon: Trash2, label: 'Delete', action: () => { onDelete(project.id); setMenuOpen(false); }, danger: true },
                  ].map(({ icon: Icon, label, action, danger }) => (
                    <button
                      key={label}
                      onClick={action}
                      className={`w-full flex items-center gap-2.5 px-3 py-2 text-sm transition-colors ${danger ? 'text-red-600 hover:bg-red-50' : 'text-gray-700 hover:bg-gray-50'}`}
                    >
                      <Icon className="w-4 h-4" />
                      {label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 text-xs text-gray-400">
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {formatDate(project.lastModified)}
          </span>
          {project.collaborators.length > 0 && (
            <span className="flex items-center gap-1">
              <Users className="w-3 h-3" />
              {project.collaborators.length + 1}
            </span>
          )}
          {project.isShared && (
            <span className="flex items-center gap-1 text-green-500">
              <Share2 className="w-3 h-3" />
              Shared
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
