import React from 'react';
import ProjectCard from './ProjectCard';
import type { Project } from '../../types';

interface ProjectGridProps {
  projects: Project[];
  onStar: (id: string) => void;
  onShare: (project: Project) => void;
  onDuplicate: (id: string) => void;
  onArchive: (id: string) => void;
  onDelete: (id: string) => void;
  onOpen: (id: string) => void;
}

const ProjectGrid: React.FC<ProjectGridProps> = (props) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {props.projects.map((project) => (
        <ProjectCard
          key={project.id}
          project={project}
          onStar={props.onStar}
          onShare={props.onShare}
          onDuplicate={props.onDuplicate}
          onArchive={props.onArchive}
          onDelete={props.onDelete}
          onOpen={props.onOpen}
        />
      ))}
    </div>
  );
};

export default ProjectGrid;
