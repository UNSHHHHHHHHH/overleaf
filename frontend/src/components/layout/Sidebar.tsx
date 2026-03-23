import React from 'react';
import { FolderOpen, Star, Users, Archive, Trash2, Layout, X } from 'lucide-react';
import type { ProjectFilter } from '../../types';

interface SidebarProps {
  currentFilter: ProjectFilter;
  onFilterChange: (filter: ProjectFilter) => void;
  isOpen?: boolean;
  onClose?: () => void;
}

const navItems: { filter: ProjectFilter; label: string; icon: React.ElementType }[] = [
  { filter: 'all', label: 'All Projects', icon: FolderOpen },
  { filter: 'starred', label: 'Starred', icon: Star },
  { filter: 'shared', label: 'Shared with me', icon: Users },
  { filter: 'archived', label: 'Archived', icon: Archive },
  { filter: 'trash', label: 'Trash', icon: Trash2 },
];

const Sidebar: React.FC<SidebarProps> = ({ currentFilter, onFilterChange, isOpen, onClose }) => {
  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-30 lg:hidden"
          onClick={onClose}
        />
      )}
      <aside
        className={`
          fixed lg:static inset-y-0 left-0 z-40 w-56 bg-white border-r border-gray-200
          flex flex-col transform transition-transform duration-200 lg:translate-x-0
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        <div className="flex items-center justify-between p-4 lg:hidden border-b border-gray-200">
          <span className="font-semibold text-gray-900">Menu</span>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded">
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto">
          <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-3 py-2">
            Projects
          </div>
          {navItems.map(({ filter, label, icon: Icon }) => (
            <button
              key={filter}
              onClick={() => { onFilterChange(filter); onClose?.(); }}
              className={`
                w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors
                ${currentFilter === filter
                  ? 'bg-green-50 text-green-700'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}
              `}
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              {label}
            </button>
          ))}

          <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-3 py-2 mt-4">
            Templates
          </div>
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors">
            <Layout className="w-4 h-4 flex-shrink-0" />
            Browse Templates
          </button>
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
