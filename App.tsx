import React, { useState, useEffect } from 'react';
import { Code2, ChevronDown, Sun, Moon } from 'lucide-react';
import { links, PROJECTS } from './src/types/constants';
import { ProjectCard } from './src/components/ProjectCard';
import { Modal } from './src/components/Modal';
import { AboutSection } from './src/components/AboutSection';
import { ContactSection } from './src/components/ContactSection';
import { PhotographySection } from './src/components/PhotographySection';
import { Project } from './src/types/types';
import {version as Package} from './package.json';

const App: React.FC = () => {
  // Initialize directly with static data
  const [projects] = useState<Project[]>(PROJECTS);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('theme');
      if (savedTheme === 'light' || savedTheme === 'dark') {
        return savedTheme;
      }
      return 'dark';
    }
    return 'dark';
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const openModal = (project: Project) => {
    setSelectedProject(project);
  };

  const closeModal = () => {
    setSelectedProject(null);
  };

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-[#050505] text-neutral-900 dark:text-neutral-200 selection:bg-[#FF0000] selection:text-white transition-colors duration-300">
      
      {/* Header / Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-[#050505]/80 backdrop-blur-md border-b border-neutral-200 dark:border-neutral-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <a 
            href="#home" 
            onClick={(e) => handleSmoothScroll(e, 'home')}
            className="flex items-center gap-2 font-bold text-xl text-neutral-900 dark:text-white tracking-tighter focus:outline-none focus:ring-2 focus:ring-[#FF0000] rounded-lg px-2"
          >
            <Code2 className="text-[#FF0000]" />
            <span>WDENBERG<span className="text-[#FF0000]">.</span>PORTFOLIO</span>
          </a>
          <div className="flex items-center gap-6">
            <div className="hidden md:flex items-center gap-6 text-sm font-medium text-neutral-600 dark:text-neutral-400">
              <a href="#about" onClick={(e) => handleSmoothScroll(e, 'about')} className="hover:text-[#FF0000] dark:hover:text-white transition-colors">Sobre</a>
              <a href="#projects" onClick={(e) => handleSmoothScroll(e, 'projects')} className="hover:text-[#FF0000] dark:hover:text-white transition-colors">Projetos</a>
              <a href="#photography" onClick={(e) => handleSmoothScroll(e, 'photography')} className="hover:text-[#FF0000] dark:hover:text-white transition-colors">Fotografia</a>
              <a href="#contact" onClick={(e) => handleSmoothScroll(e, 'contact')} className="hover:text-[#FF0000] dark:hover:text-white transition-colors">Contato</a>
            </div>
            
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 hover:text-[#FF0000] dark:hover:text-white transition-all focus:outline-none focus:ring-2 focus:ring-[#FF0000]"
              aria-label="Alternar tema"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header id="home" className="relative pt-32 pb-20 px-6 max-w-7xl mx-auto flex flex-col items-center text-center scroll-mt-20">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#FF0000]/20 blur-[120px] rounded-full -z-10 opacity-30 pointer-events-none" />
        
        <h1 className="text-5xl md:text-7xl font-extrabold text-neutral-900 dark:text-white tracking-tight mb-6 animate-fade-in">
          Transformando ideias <br />
          em <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF0000] to-red-800">Experiências Digitais</span>.
        </h1>
        <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mb-10 animate-fade-in" style={{ animationDelay: '0.1s' }}>
          Desenvolvedor Front-End especializado em criar interfaces modernas, responsivas e de alta performance com foco total na experiência do usuário.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 animate-fade-in" style={{ animationDelay: '0.2s' }}>
           <a 
             href="#projects" 
             onClick={(e) => handleSmoothScroll(e, 'projects')}
             className="px-8 py-3 bg-[#FF0000] text-white font-semibold rounded-full hover:bg-red-700 transition-all hover:scale-105 shadow-[0_0_20px_rgba(255,0,0,0.4)] focus:outline-none"
           >
             Ver Projetos
           </a>
           <a href={links.cv} target="_blank" className="px-8 py-3 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white font-semibold rounded-full border border-neutral-200 dark:border-neutral-800 hover:border-neutral-400 dark:hover:border-neutral-600 transition-all hover:bg-neutral-50 dark:hover:bg-neutral-800 focus:outline-none focus:ring-4 focus:ring-neutral-200 dark:focus:ring-neutral-700">
             Baixar CV
           </a>
        </div>

        <a href="#about"  onClick={(e) => handleSmoothScroll(e, 'about')} className="mt-20 animate-bounce text-neutral-400 hover:text-[#FF0000] transition-colors">
          <ChevronDown size={32} />
        </a>
      </header>

      <AboutSection />

      {/* PROJECTS SECTION */}
      <section id="projects" className="py-24 px-6 relative scroll-mt-16">
        <div className="max-w-7xl mx-auto">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-white mb-4 flex items-center gap-3">
                <span className="w-2 h-10 bg-[#FF0000] rounded-full inline-block"></span>
                Meus Projetos
              </h2>
              <p className="text-neutral-600 dark:text-neutral-400 max-w-lg">
                Uma seleção dos meus trabalhos recentes. Clique nos cards para ver detalhes técnicos e funcionalidades.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <ProjectCard 
                key={project.id} 
                project={project} 
                onClick={openModal} 
              />
            ))}
          </div>

        </div>
      </section>

      {/* PHOTOGRAPHY SECTION */}
      <PhotographySection />

      <ContactSection />

      <footer className="bg-white dark:bg-neutral-900 border-t border-neutral-200 dark:border-neutral-800 py-8 px-6 transition-colors duration-300">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <div className="text-neutral-500 text-sm">
            © {new Date().getFullYear()} Wdenberg. Todos os direitos reservados.
            <small className='ml-2'> Versão {Package}</small>
          </div>
          <p className="text-neutral-600 dark:text-neutral-400 text-sm">
            Feito com <span className="text-[#FF0000]">React</span> & <span className="text-[#FF0000]">Tailwind</span>
          </p>
        </div>
      </footer>

      <Modal 
        isOpen={!!selectedProject} 
        onClose={closeModal} 
        project={selectedProject} 
      />
    </div>
  );
};

export default App;