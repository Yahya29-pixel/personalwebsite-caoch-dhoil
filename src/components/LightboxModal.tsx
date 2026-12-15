import { useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from 'lucide-react';

export interface LightboxItem {
  image: string;
  title: string;
  subtitle?: string;
  meta?: string;
}

interface LightboxModalProps {
  items: LightboxItem[];
  currentIndex: number | null;
  onClose: () => void;
  onChangeIndex: (newIndex: number) => void;
}

export function LightboxModal({
  items,
  currentIndex,
  onClose,
  onChangeIndex,
}: LightboxModalProps) {
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    setZoomed(false);
  }, [currentIndex]);

  useEffect(() => {
    if (currentIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        onChangeIndex((currentIndex - 1 + items.length) % items.length);
      } else if (e.key === 'ArrowRight') {
        onChangeIndex((currentIndex + 1) % items.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [currentIndex, items.length, onClose, onChangeIndex]);

  if (currentIndex === null || !items[currentIndex]) return null;

  const activeItem = items[currentIndex];
  const hasMultiple = items.length > 1;

  const handlePrev = () => onChangeIndex((currentIndex - 1 + items.length) % items.length);
  const handleNext = () => onChangeIndex((currentIndex + 1) % items.length);

  return (
    <div
      className="fixed inset-0 z-50 bg-[#091626]/95 backdrop-blur-sm flex flex-col justify-between p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={activeItem.title}
      onClick={onClose}
    >
      {/* Top Toolbar */}
      <div
        className="flex items-center justify-between gap-4 text-white max-w-6xl w-full mx-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#E52535] tabular-nums">
            {currentIndex + 1} / {items.length}
            {activeItem.subtitle ? ` · ${activeItem.subtitle}` : ''}
          </p>
          <h3 className="font-display text-lg sm:text-xl font-bold uppercase tracking-wide truncate">
            {activeItem.title}
          </h3>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setZoomed((z) => !z)}
            className="w-10 h-10 bg-white/10 hover:bg-white/20 text-white flex items-center justify-center rounded-xs transition-colors cursor-pointer"
            aria-label={zoomed ? 'Zoom out image' : 'Zoom in image'}
          >
            {zoomed ? <ZoomOut className="w-5 h-5" /> : <ZoomIn className="w-5 h-5" />}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 bg-[#E52535] hover:bg-[#c81d2c] text-white flex items-center justify-center rounded-xs transition-colors cursor-pointer"
            aria-label="Close lightbox"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Image Stage */}
      <div
        className="flex-1 flex items-center justify-center relative my-4 overflow-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {hasMultiple && (
          <button
            type="button"
            onClick={handlePrev}
            className="hidden sm:flex w-11 h-11 bg-[#102B50]/90 hover:bg-[#E52535] text-white items-center justify-center rounded-xs transition-colors absolute left-2 lg:left-6 z-20 cursor-pointer"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
        )}

        <img
          src={activeItem.image}
          alt={activeItem.title}
          onClick={() => setZoomed((z) => !z)}
          className={`max-w-full transition-transform duration-300 select-none shadow-2xl ${
            zoomed
              ? 'max-h-none scale-125 sm:scale-150 cursor-zoom-out'
              : 'max-h-[75vh] object-contain cursor-zoom-in'
          }`}
        />

        {hasMultiple && (
          <button
            type="button"
            onClick={handleNext}
            className="hidden sm:flex w-11 h-11 bg-[#102B50]/90 hover:bg-[#E52535] text-white items-center justify-center rounded-xs transition-colors absolute right-2 lg:right-6 z-20 cursor-pointer"
            aria-label="Next image"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        )}
      </div>

      {/* Bottom Info & Mobile Controls */}
      <div
        className="max-w-4xl w-full mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="text-xs sm:text-sm text-white/75">{activeItem.meta || ''}</p>
        {hasMultiple && (
          <div className="flex sm:hidden items-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              className="px-4 py-2 bg-[#102B50] text-white text-xs font-bold uppercase tracking-wider rounded-xs"
            >
              Prev
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="px-4 py-2 bg-[#102B50] text-white text-xs font-bold uppercase tracking-wider rounded-xs"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
