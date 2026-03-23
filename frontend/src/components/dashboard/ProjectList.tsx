import React from 'react';
import { Star, Share2, Copy, Archive, Trash2, FileText, Users, Clock, MoreVertical } from 'lucide-react';
import type { Project } from '../../types';
import { useState } from 'react';

interface ProjectListProps {
  projects: Project[];
  onStar: (id: string) => void;
  onShare: (project: Project) => void;
  onDuplicate: (id: string) => void;
  onArchive: (id: string) => void;
  onDelete: (id: string) => void;
  onOpen: (id: string) => void;
}

const ProjectListRow: React.FC<{
  project: Project;
  onStar: (id: string) => void;
  onShare: (project: Project) => void;
  onDuplicate: (id: string) => void;
  onArchive: (id: string) => void;
  onDelete: (id: string) => void;
  onOpen: (id: string) => void;
}> = ({ project, onStar, onShare, onDuplicate, onArchive, onDelete, onOpen }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    const now = new Date();
    const diff = now.getTime() - d.getTime();
    const days = Math.floor(diff / 86400000);
    if (days === 0) return 'Today';
    if (days === 1) return 'Yesterday';
    if (days < 7) return `${days}d ago`;
    return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-3 hover:shadow-sm transition-shadow flex items-center gap-3">
      <div className="w-9 h-9 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
        <FileText className="w-5 h-5 text-gray-400" />
      </div>

      <div className="flex-1 min-w-0">
        <button
          className="text-sm font-medium text-gray-900 hover:text-green-600 transition-colors text-left truncate block w-full"
          onClick={() => onOpen(project.id)}
        >
          {project.title}
        </button>
        <div className="flex items-center gap-3 text-xs text-gray-400 mt-0.5">
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {formatDate(project.lastModified)}
          </span>
          {project.collaborators.length > 0 && (
            <span className="flex items-center gap-1">
              <Users className="w-3 h-3" />
              {project.collaborators.length + 1} members
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center gap-1 flex-shrink-0">
        <button
          onClick={() => onStar(project.id)}
          className={`p-1.5 rounded hover:bg-gray-100 transition-colors ${project.isStarred ? 'text-yellow-400' : 'text-gray-300 hover:text-yellow-400'}`}
        >
          <Star className={`w-4 h-4 ${project.isStarred ? 'fill-current' : ''}`} />
        </button>

        <div className="relative">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-1.5 rounded hover:bg-gray-100 transition-colors text-gray-400 hover:text-gray-600"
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
  );
};

const ProjectList: React.FC<ProjectListProps> = (props) => {
  return (
    <div className="space-y-2">
      {props.projects.map((project) => (
        <ProjectListRow key={project.id} project={project} {...props} />
      ))}
    </div>
  );
};

export default ProjectList;
