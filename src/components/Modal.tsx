import React, { useEffect, useRef } from 'react';
import { X, Github, ExternalLink } from 'lucide-react';
import { Project } from '../types/types';
import { Badge } from './Badge';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: Project | null;
}

export const Modal: React.FC<ModalProps> = ({ isOpen, onClose, project }) => {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleEscape);
      // Move focus to modal content for accessibility
      setTimeout(() => modalRef.current?.focus(), 50);
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !project) return null;

  return (
    <div 
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 dark:bg-black/80 backdrop-blur-sm animate-backdrop-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      aria-describedby="modal-description"
    >
      <div 
        ref={modalRef}
        className="relative bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl focus:outline-none flex flex-col animate-modal-in"
        onClick={(e) => e.stopPropagation()}
        tabIndex={-1}
      >
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 bg-white/50 dark:bg-black/50 text-neutral-900 dark:text-white rounded-full hover:bg-[#FF0000] hover:text-white transition-colors duration-300 backdrop-blur-md border border-neutral-200 dark:border-white/10"
          aria-label="Fechar Detalhes"
        >
          <X size={24} />
        </button>

        {/* Hero Image */}
        <div className="relative h-64 md:h-80 w-full shrink-0">
          <img 
            src={project.imageUrl} 
            alt={project.title} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-neutral-900 via-transparent to-transparent" />
        </div>

        {/* Content */}
        <div className="p-6 md:p-10 -mt-10 relative">
          <h2 id="modal-title" className="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-white mb-4">
            {project.title}
          </h2>

          <div className="flex flex-wrap gap-2 mb-6">
            {project.technologies.map((tech) => (
              <Badge key={tech} label={tech} />
            ))}
          </div>

          <div className="grid md:grid-cols-3 gap-8 text-neutral-600 dark:text-neutral-300">
            <div className="md:col-span-2 space-y-6">
              <div id="modal-description">
                <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-2">Sobre o Projeto</h3>
                <p className="leading-relaxed text-neutral-600 dark:text-neutral-400">
                  {project.longDescription || project.description}
                </p>
              </div>

              {project.features && (
                <div>
                  <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-2">Principais Funcionalidades</h3>
                  <ul className="list-disc list-inside space-y-1 text-neutral-600 dark:text-neutral-400 marker:text-[#FF0000]">
                    {project.features.map((feature, idx) => (
                      <li key={idx}>{feature}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="md:col-span-1 flex flex-col gap-4">
              <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">Links</h3>
              {project.repoUrl && (
                <a 
                  href={project.repoUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-lg bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-800/80 border border-neutral-200 dark:border-neutral-700 hover:border-[#FF0000] dark:hover:border-[#FF0000] text-neutral-700 dark:text-neutral-200 hover:text-neutral-900 dark:hover:text-white transition-all group"
                >
                  <Github size={20} className="group-hover:text-[#FF0000] transition-colors" />
                  <span className="font-medium">Repositório</span>
                </a>
              )}
              {project.liveUrl && (
                <a 
                  href={project.liveUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-lg bg-[#FF0000] text-white hover:bg-red-700 transition-all shadow-lg shadow-red-900/20"
                >
                  <ExternalLink size={20} />
                  <span className="font-medium">Ver Online</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};