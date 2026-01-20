import React from 'react';
import { ExternalLink, Github } from 'lucide-react';
import { Project } from '../types/types';
import { Badge } from './Badge';

interface ProjectCardProps {
  project: Project;
  onClick: (project: Project) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onClick }) => {
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClick(project);
    }
  };

  const handleLinkClick = (e: React.MouseEvent) => {
    e.stopPropagation();
  };

  return (
    <article 
      className="group relative bg-white dark:bg-dark-800 rounded-xl overflow-hidden border border-neutral-200 dark:border-neutral-800 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_30px_-15px_rgba(255,0,0,0.3)] hover:border-[#FF0000]/30 flex flex-col h-full cursor-pointer focus-within:ring-2 focus-within:ring-[#FF0000] focus-within:ring-offset-2 focus-within:ring-offset-white dark:focus-within:ring-offset-black outline-none shadow-sm dark:shadow-none"
      onClick={() => onClick(project)}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
      aria-label={`Ver detalhes do projeto ${project.title}`}
    >
      
      {/* Thumbnail Image Container */}
      <div className="relative h-48 w-full overflow-hidden">
        <div className="absolute inset-0 bg-neutral-200 dark:bg-neutral-900 animate-pulse" />
        <img 
          src={project.imageUrl} 
          alt="" 
          aria-hidden="true"
          className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110 group-hover:filter group-hover:brightness-75"
          loading="lazy"
        />
        
        {/* Overlay Actions (Visible on Hover or Focus Within) */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-300 bg-black/40 backdrop-blur-[2px] gap-4">
          <a 
            href={project.repoUrl} 
            className="p-3 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white rounded-full hover:bg-[#FF0000] dark:hover:bg-[#FF0000] hover:text-white transition-colors duration-300 border border-neutral-200 dark:border-neutral-700 hover:border-[#FF0000] focus:outline-none focus:ring-2 focus:ring-white"
            title="Ver Código"
            aria-label={`Ver código fonte de ${project.title}`}
            onClick={handleLinkClick}
          >
            <Github size={20} />
          </a>
          <a 
            href={project.liveUrl} 
            className="p-3 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white rounded-full hover:bg-[#FF0000] dark:hover:bg-[#FF0000] hover:text-white transition-colors duration-300 border border-neutral-200 dark:border-neutral-700 hover:border-[#FF0000] focus:outline-none focus:ring-2 focus:ring-white"
            title="Ver Projeto Online"
            aria-label={`Ver projeto ${project.title} online`}
            onClick={handleLinkClick}
          >
            <ExternalLink size={20} />
          </a>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-2 group-hover:text-[#FF0000] transition-colors duration-300">
          {project.title}
        </h3>
        
        <p className="text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed mb-4 line-clamp-2 flex-grow">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-auto">
          {project.technologies.slice(0, 3).map((tech) => (
            <Badge key={`${project.id}-${tech}`} label={tech} />
          ))}
          {project.technologies.length > 3 && (
            <span className="text-xs text-neutral-500 py-1 px-2">+ {project.technologies.length - 3}</span>
          )}
        </div>
      </div>
    </article>
  );
};