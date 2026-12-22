import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';
import { soundManager } from '../utils/sound';

interface Props {
  images: string[];
  title: string;
  intervalMs?: number;
}

export const ImageCarousel: React.FC<Props> = ({ images, title, intervalMs = 4000 }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (!images || images.length <= 1 || isPaused || isLightboxOpen) return;
    const timer = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % images.length);
    }, intervalMs);
    return () => clearInterval(timer);
  }, [images, intervalMs, isPaused, isLightboxOpen]);

  if (!images || images.length === 0) return null;

  const handleNext = () => {
    soundManager.playClickSound();
    setCurrentIndex((currentIndex + 1) % images.length);
  };

  const handlePrev = () => {
    soundManager.playClickSound();
    setCurrentIndex((currentIndex - 1 + images.length) % images.length);
  };

  return (
    <>
      <div 
        className="my-4 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 shadow-md bg-slate-900/5 dark:bg-slate-800 relative group cursor-pointer"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Carousel Track with smooth left-to-right slide */}
        <div 
          className="relative h-64 sm:h-80 w-full overflow-hidden bg-slate-950"
          onClick={() => {
            soundManager.playClickSound();
            setIsLightboxOpen(true);
          }}
        >
          <div 
            className="flex h-full transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {images.map((img, idx) => (
              <div key={idx} className="min-w-full h-full flex items-center justify-center relative flex-shrink-0">
                <img
                  src={img}
                  alt={`${title} - ภาพที่ ${idx + 1}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain pointer-events-none"
                />
                <div className="absolute top-3 right-3 bg-black/60 text-white p-1.5 rounded-full backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="w-4 h-4" />
                </div>
              </div>
            ))}
          </div>

          {/* Gradient Overlay for Controls */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-between p-4 pointer-events-none">
            <span className="text-xs text-white font-medium bg-black/60 px-2.5 py-1 rounded-md backdrop-blur-xs">
              ภาพที่ {currentIndex + 1} จาก {images.length} ({title}) - คลิกเพื่อขยายดูภาพ
            </span>
          </div>

          {/* Navigation Arrows */}
          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrev();
                }}
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 hover:bg-black/80 text-white backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity z-10"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleNext();
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 hover:bg-black/80 text-white backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity z-10"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>

        {/* Dots Indicator */}
        {images.length > 1 && (
          <div className="flex items-center justify-center gap-2 py-2.5 bg-slate-900/80">
            {images.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  soundManager.playClickSound();
                  setCurrentIndex(idx);
                }}
                className={`w-2 h-2 rounded-full transition-all ${
                  currentIndex === idx ? 'bg-indigo-500 w-6' : 'bg-slate-600 hover:bg-slate-400'
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Lightbox Modal for Fullscreen Image View */}
      {isLightboxOpen && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 animate-fade-in">
          <button
            type="button"
            onClick={() => {
              soundManager.playClickSound();
              setIsLightboxOpen(false);
            }}
            className="absolute top-4 right-4 text-white p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-10"
            title="ปิด"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="relative max-w-5xl max-h-[85vh] w-full h-full flex flex-col items-center justify-center">
            <img
              src={images[currentIndex]}
              alt={`${title} - ภาพขยาย ${currentIndex + 1}`}
              referrerPolicy="no-referrer"
              className="max-w-full max-h-[75vh] object-contain rounded-xl shadow-2xl border border-white/10"
            />
            <div className="mt-4 text-center text-white">
              <p className="text-lg font-semibold">{title}</p>
              <p className="text-sm text-slate-400">ภาพที่ {currentIndex + 1} จาก {images.length}</p>
            </div>

            {/* Lightbox Navigation */}
            {images.length > 1 && (
              <div className="flex items-center gap-4 mt-6">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="px-4 py-2 rounded-lg bg-white/20 hover:bg-white/30 text-white font-medium flex items-center gap-2 backdrop-blur-sm transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" /> ภาพก่อนหน้า
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="px-4 py-2 rounded-lg bg-white/20 hover:bg-white/30 text-white font-medium flex items-center gap-2 backdrop-blur-sm transition-colors"
                >
                  ภาพถัดไป <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

