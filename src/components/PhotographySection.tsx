import React, { useState, useEffect, useRef } from 'react';
import { Camera, X, Maximize2, ChevronLeft, ChevronRight } from 'lucide-react';
import { PHOTOS } from '../types/constants';
import { Photo } from '../types/types';

export const PhotographySection: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Handle keyboard navigation for Lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedPhoto) return;

      if (e.key === 'Escape') {
        setSelectedPhoto(null);
      } else if (e.key === 'ArrowRight') {
        navigatePhoto(1);
      } else if (e.key === 'ArrowLeft') {
        navigatePhoto(-1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedPhoto]);

  const navigatePhoto = (direction: number) => {
    if (!selectedPhoto) return;
    const currentIndex = PHOTOS.findIndex(p => p.id === selectedPhoto.id);
    const newIndex = (currentIndex + direction + PHOTOS.length) % PHOTOS.length;
    setSelectedPhoto(PHOTOS[newIndex]);
  };

  const getAnimClass = (delay: string) => 
    `transform transition-all duration-1000 ease-out ${
      isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
    }`;

  return (
    <section id="photography" ref={sectionRef} className="py-24 px-6 relative bg-neutral-50 dark:bg-[#050505] scroll-mt-16">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className={`flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 ${getAnimClass('0ms')}`}>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-white mb-4 flex items-center gap-3">
              <span className="w-2 h-10 bg-[#FF0000] rounded-full inline-block"></span>
              Fotografia
            </h2>
            <p className="text-neutral-600 dark:text-neutral-400 max-w-lg flex items-center gap-2">
              <Camera size={18} className="text-[#FF0000]" />
              Capturando momentos e perspectivas únicas através da lente.
            </p>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PHOTOS.map((photo, index) => (
            <div 
              key={photo.id}
              className={`group relative aspect-[4/3] rounded-xl overflow-hidden cursor-pointer shadow-md hover:shadow-xl transition-all duration-300 ${getAnimClass('')}`}
              style={{ transitionDelay: `${index * 100}ms` }}
              onClick={() => setSelectedPhoto(photo)}
            >
              <div className="absolute inset-0 bg-neutral-900/0 group-hover:bg-neutral-900/30 transition-colors duration-300 z-10" />
              <img 
                src={photo.thumbnailUrl} 
                alt={photo.title}
                className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              
              {/* Overlay Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-6 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-4 group-hover:translate-y-0">
                <span className="text-[#FF0000] text-xs font-bold uppercase tracking-wider mb-1">{photo.category}</span>
                <div className="flex justify-between items-end">
                  <h3 className="text-white font-bold text-lg">{photo.title}</h3>
                  <div className="p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-[#FF0000] transition-colors">
                    <Maximize2 size={16} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedPhoto && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-xl animate-backdrop-in"
          onClick={() => setSelectedPhoto(null)}
        >
          {/* Controls */}
          <button 
            className="absolute top-4 right-4 p-3 text-white/50 hover:text-white hover:bg-white/10 rounded-full transition-all z-50"
            onClick={(e) => { e.stopPropagation(); setSelectedPhoto(null); }}
          >
            <X size={32} />
          </button>

          <button 
            className="absolute left-4 top-1/2 -translate-y-1/2 p-3 text-white/50 hover:text-white hover:bg-white/10 rounded-full transition-all hidden md:block z-50"
            onClick={(e) => { e.stopPropagation(); navigatePhoto(-1); }}
          >
            <ChevronLeft size={48} />
          </button>

          <button 
            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 text-white/50 hover:text-white hover:bg-white/10 rounded-full transition-all hidden md:block z-50"
            onClick={(e) => { e.stopPropagation(); navigatePhoto(1); }}
          >
            <ChevronRight size={48} />
          </button>

          {/* Main Image */}
          <div 
            className="relative max-w-7xl max-h-[90vh] p-4 flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img 
              src={selectedPhoto.url} 
              alt={selectedPhoto.title}
              className="max-h-[85vh] w-auto object-contain rounded-md shadow-2xl animate-modal-in"
            />
            <div className="mt-4 text-center">
              <h3 className="text-white text-xl font-bold">{selectedPhoto.title}</h3>
              <p className="text-neutral-400 text-sm">{selectedPhoto.category}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};