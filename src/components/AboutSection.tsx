import React, { useEffect, useRef, useState } from 'react';
import { MapPin, Server, Layout, Terminal, Cpu } from 'lucide-react';

export const AboutSection: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // Execute animation only once
        }
      },
      {
        threshold: 0.15, // Trigger when 15% of the section is visible
        rootMargin: '0px 0px -50px 0px'
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Utility to generate animation classes based on visibility state
  const getAnimClass = (delayVal: string) => 
    `transform transition-all duration-1000 ease-out ${
      isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
    }`;

  return (
    <section 
      id="about" 
      ref={sectionRef}
      className="py-24 px-6 relative bg-white dark:bg-dark-900 scroll-mt-16 overflow-hidden"
    >
      {/* Background decoration */}
      <div className={`absolute top-20 right-0 w-[500px] h-[500px] bg-red-500/5 dark:bg-red-900/10 blur-[120px] rounded-full -z-10 transition-opacity duration-1000 ${isVisible ? 'opacity-50' : 'opacity-0'} pointer-events-none`} />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Text Content */}
        <div className="space-y-8">
          <div 
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/10 text-[#FF0000] text-sm font-medium border border-red-500/20 ${getAnimClass('')}`}
            style={{ transitionDelay: '0ms' }}
          >
            <Terminal size={16} />
            <span>Sobre Mim</span>
          </div>

          <h2 
            className={`text-4xl md:text-5xl font-bold text-neutral-900 dark:text-white leading-tight ${getAnimClass('')}`}
            style={{ transitionDelay: '100ms' }}
          >
            Olá, sou <span className="text-[#FF0000]">Wdenberg</span>.
          </h2>

          <div 
            className={`space-y-6 text-neutral-600 dark:text-neutral-400 text-lg leading-relaxed ${getAnimClass('')}`}
            style={{ transitionDelay: '200ms' }}
          >
            <p className="flex items-center gap-2 text-neutral-700 dark:text-neutral-300">
              <MapPin className="text-[#FF0000]" size={20} />
              Sou Pernambucano
            </p>
            
            <p>
              Desenvolvedor Full Stack | Entregando performance com Java, TypeScript e um olhar de fotógrafo.
            </p>

            <p>
             Apaixonado por engenharia de software, vejo o desenvolvimento como a união entre lógica rigorosa e design funcional. Com experiência que transita do banco de dados ao UI/UX, construo aplicações modernas utilizando <strong className="text-neutral-900 dark:text-white">React</strong>, <strong className="text-neutral-900 dark:text-white">Vite</strong> e <strong className="text-neutral-900 dark:text-white">Shadcn/UI</strong>, <strong className="text-neutral-900 dark:text-white">SaaS e Multi-Tenancy</strong>, sempre amparadas por backends sólidos em Spring Boot ou Node.js.
            </p>

            <p>
             Minha especialidade é dar vida a dados complexos, criando dashboards intuitivos e sistemas escaláveis que resolvem problemas reais. Busco sempre o código limpo, testes rigorosos e uma arquitetura que suporte o crescimento do negócio.
            </p>
            <p>
              <strong className="text-neutral-900 dark:text-white">Onde a tecnologia encontra a imagem:</strong> Minha carreira paralela como fotógrafo profissional influencia diretamente meu trabalho como desenvolvedor. Essa dualidade me permite entregar interfaces com uma harmonia visual e um cuidado estético acima da média do mercado.
            </p>
          </div>
        </div>

        {/* Visual/Tech Stack Display */}
        <div className="relative">
          {/* Grid Layout for Tech Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            
            {/* Card 1: Backend/Security */}
            <div 
              className={`p-6 bg-neutral-50 dark:bg-neutral-900/50 backdrop-blur-sm border border-neutral-200 dark:border-neutral-800 rounded-2xl hover:border-[#FF0000]/30 hover:-translate-y-2 hover:shadow-lg hover:shadow-red-900/10 group ${getAnimClass('')}`}
              style={{ transitionDelay: '300ms' }}
            >
              <div className="w-12 h-12 bg-white dark:bg-neutral-800 border border-neutral-100 dark:border-transparent rounded-lg flex items-center justify-center mb-4 group-hover:bg-[#FF0000]/10 transition-colors duration-300">
                <Server className="text-[#FF0000]" size={24} />
              </div>
              <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-2">Backend & Segurança</h3>
              <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-4">Arquiteturas robustas e escaláveis.</p>
              <div className="flex flex-wrap gap-2">
                <span className="px-2 py-1 text-xs bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-300 rounded">Node.js</span>
                <span className="px-2 py-1 text-xs bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-300 rounded">Java</span>
                <span className="px-2 py-1 text-xs bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-300 rounded">Spring Boot</span>
                <span className="px-2 py-1 text-xs bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-300 rounded">PostgreSQL</span>
              </div>
            </div>

            {/* Card 2: Frontend/Agility */}
            <div 
              className={`p-6 bg-neutral-50 dark:bg-neutral-900/50 backdrop-blur-sm border border-neutral-200 dark:border-neutral-800 rounded-2xl hover:border-[#FF0000]/30 hover:-translate-y-2 hover:shadow-lg hover:shadow-red-900/10 group sm:mt-12 ${getAnimClass('')}`}
              style={{ transitionDelay: '450ms' }}
            >
              <div className="w-12 h-12 bg-white dark:bg-neutral-800 border border-neutral-100 dark:border-transparent rounded-lg flex items-center justify-center mb-4 group-hover:bg-[#FF0000]/10 transition-colors duration-300">
                <Layout className="text-[#FF0000]" size={24} />
              </div>
              <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-2">Frontend & UX</h3>
              <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-4">Interfaces ágeis e responsivas.</p>
              <div className="flex flex-wrap gap-2">
                <span className="px-2 py-1 text-xs bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-300 rounded">TypeScript</span>
                <span className="px-2 py-1 text-xs bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-300 rounded">Next.js</span>
                <span className="px-2 py-1 text-xs bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-300 rounded">React.js</span>
                <span className="px-2 py-1 text-xs bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-300 rounded">Tailwind</span>
              </div>
            </div>

            {/* Card 3: Architecture */}
            <div 
              className={`p-6 bg-neutral-50 dark:bg-neutral-900/50 backdrop-blur-sm border border-neutral-200 dark:border-neutral-800 rounded-2xl hover:border-[#FF0000]/30 hover:-translate-y-2 hover:shadow-lg hover:shadow-red-900/10 group ${getAnimClass('')}`}
              style={{ transitionDelay: '600ms' }}
            >
              <div className="w-12 h-12 bg-white dark:bg-neutral-800 border border-neutral-100 dark:border-transparent rounded-lg flex items-center justify-center mb-4 group-hover:bg-[#FF0000]/10 transition-colors duration-300">
                <Cpu className="text-[#FF0000]" size={24} />
              </div>
              <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-2">SaaS & DevOps</h3>
              <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-4">Multi-tenancy e alta performance.</p>
              <div className="flex flex-wrap gap-2">
                <span className="px-2 py-1 text-xs bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-300 rounded">Docker</span>
                <span className="px-2 py-1 text-xs bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-300 rounded">CI/CD</span>
                <span className="px-2 py-1 text-xs bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-300 rounded">AWS</span>
                <span className="px-2 py-1 text-xs bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-300 rounded">GIT</span>
              </div>
            </div>

            {/* Card 4: Stats/Experience */}
            <div 
              className={`p-6 bg-gradient-to-br from-[#FF0000] to-red-900 rounded-2xl sm:mt-12 flex flex-col justify-center text-white shadow-lg shadow-red-900/20 hover:scale-105 transition-all duration-300 ${getAnimClass('')}`}
              style={{ transitionDelay: '750ms' }}
            >
              <div className="text-4xl font-bold mb-1">+3</div>
              <div className="text-red-100 font-medium text-sm">Anos de experiência focados em entrega de valor.</div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};