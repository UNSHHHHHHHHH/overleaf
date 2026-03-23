import React, { useState } from 'react';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import type { User, Notification, ProjectFilter } from '../../types';

interface MainLayoutProps {
  user: User;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  notifications: Notification[];
  unreadCount: number;
  onMarkAsRead: (id: string) => void;
  onMarkAllAsRead: () => void;
  onClearNotification: (id: string) => void;
  onLogout: () => void;
  currentFilter: ProjectFilter;
  onFilterChange: (filter: ProjectFilter) => void;
  children: React.ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({
  user,
  searchQuery,
  onSearchChange,
  notifications,
  unreadCount,
  onMarkAsRead,
  onMarkAllAsRead,
  onClearNotification,
  onLogout,
  currentFilter,
  onFilterChange,
  children,
}) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar
        user={user}
        searchQuery={searchQuery}
        onSearchChange={onSearchChange}
        notifications={notifications}
        unreadCount={unreadCount}
        onMarkAsRead={onMarkAsRead}
        onMarkAllAsRead={onMarkAllAsRead}
        onClearNotification={onClearNotification}
        onLogout={onLogout}
        onMenuToggle={() => setSidebarOpen(true)}
      />
      <div className="flex flex-1">
        <Sidebar
          currentFilter={currentFilter}
          onFilterChange={onFilterChange}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />
        <main className="flex-1 min-w-0 p-4 lg:p-6">{children}</main>
      </div>
    </div>
  );
};

export default MainLayout;
