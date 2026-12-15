import { useState, useMemo } from 'react';
import { ZoomIn } from 'lucide-react';
import { GALLERY_PHOTOS, GalleryCategory } from '../data/portfolioData';

const CATEGORIES: GalleryCategory[] = [
  'All',
  'Private Training',
  'Group Class',
  'Open Class',
  'Corporate Class',
];

interface GallerySectionProps {
  onSelectPhoto: (filteredIndex: number, visiblePhotos: typeof GALLERY_PHOTOS) => void;
}

export function GallerySection({ onSelectPhoto }: GallerySectionProps) {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');

  const visiblePhotos = useMemo(() => {
    if (activeCategory === 'All') return GALLERY_PHOTOS;
    return GALLERY_PHOTOS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="gallery" className="py-20 md:py-28 bg-[#F4F6F8] text-[#111111]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading + Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#E52535]">
              TRAINING GALLERY
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-[#102B50] leading-none">
              INSIDE THE TRAINING
            </h2>
            <p className="text-sm sm:text-base text-[#111111]/70 max-w-xl">
              Dokumentasi asli sesi Private Training, Group Class, Open Class, Corporate Class, dan
              komunitas Muaythai bersama Coach Dhoil.
            </p>
          </div>

          {/* Interactive Category Filter Buttons */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter galeri latihan">
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] rounded-xs transition-colors cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-[#E52535] text-white'
                      : 'bg-white text-[#102B50] border border-slate-300 hover:border-[#102B50]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {visiblePhotos.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => onSelectPhoto(index, visiblePhotos)}
              className="break-inside-avoid group relative block w-full text-left overflow-hidden bg-[#091626] cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#E52535]"
            >
              <img
                src={photo.image}
                alt={`${photo.title} — ${photo.subtitle}`}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-auto block transition-transform duration-500 group-hover:scale-105"
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#091626]/95 via-[#091626]/30 to-transparent opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-5">
                <div className="flex justify-end">
                  <span className="w-9 h-9 bg-[#E52535] text-white flex items-center justify-center rounded-xs shadow">
                    <ZoomIn className="w-4 h-4" />
                  </span>
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#E52535]">
                    {photo.category}
                  </p>
                  <h3 className="font-display text-xl font-bold uppercase tracking-wide text-white mt-0.5">
                    {photo.title}
                  </h3>
                  <p className="text-xs text-white/75 mt-0.5">{photo.subtitle}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
