import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Aperture, ArrowUpRight, ChevronLeft, ChevronRight, MapPin, X } from "lucide-react";

export interface LightboxSlide {
  id: string;
  image: string;
  thumb: string;
  title: string;
  categoryLabel: string;
  location: string;
  exif: string;
  snippet: string;
  objectPosition?: string;
}

interface LightboxModalProps {
  isOpen: boolean;
  slides: LightboxSlide[];
  activeIndex: number;
  onSelectIndex: (idx: number) => void;
  onClose: () => void;
  onBookShoot: (categoryLabel: string) => void;
}

/**
 * LightboxModal — Sunlit Fine-Art Museum Gallery Viewer (100% Light Theme)
 */
export function LightboxModal({
  isOpen,
  slides,
  activeIndex,
  onSelectIndex,
  onClose,
  onBookShoot,
}: LightboxModalProps) {
  const activeSlide = slides[activeIndex];

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onSelectIndex((activeIndex + 1) % slides.length);
      if (e.key === "ArrowLeft") onSelectIndex((activeIndex - 1 + slides.length) % slides.length);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, activeIndex, slides.length, onClose, onSelectIndex]);

  return (
    <AnimatePresence>
      {isOpen && activeSlide && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex flex-col bg-[#FAF7F2]/95 backdrop-blur-2xl text-espresso"
          role="dialog"
          aria-modal="true"
          aria-label="Full screen portfolio lightbox"
        >
          {/* Top Daylight Header Bar */}
          <div className="flex items-center justify-between px-5 sm:px-8 py-4 border-b border-[#E5DDD0] bg-white/80 backdrop-blur-md">
            <div className="flex items-center gap-3">
              <span className="font-mono text-[13px] font-medium text-bronze">
                {String(activeIndex + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
              </span>
              <span className="h-3.5 w-px bg-[#DED4C4]" />
              <span className="font-serif text-lg sm:text-xl font-medium text-espresso">
                {activeSlide.title}
              </span>
              <span className="hidden md:inline-flex items-center gap-1.5 rounded-full bg-linen border border-[#E5DDD0] px-3 py-1 font-mono text-xs text-umber">
                <Aperture className="w-3.5 h-3.5 text-bronze" />
                {activeSlide.exif}
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => onBookShoot(activeSlide.categoryLabel)}
                className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-champagne/20 border border-champagne/60 px-4 py-1.5 text-[13px] font-semibold text-espresso hover:bg-champagne hover:text-espresso transition-colors cursor-pointer"
              >
                <span>Inquire Similar Shoot</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-bronze" />
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close lightbox"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-linen border border-[#DED4C4] text-espresso hover:border-champagne transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Center Fine-Art Matted Image Stage */}
          <div className="relative flex-1 flex items-center justify-center px-4 sm:px-16 py-6 min-h-0">
            <button
              type="button"
              onClick={() => onSelectIndex((activeIndex - 1 + slides.length) % slides.length)}
              aria-label="Previous photo"
              className="absolute left-3 sm:left-6 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/95 border border-[#DFD5C5] text-espresso shadow-md hover:border-champagne hover:text-bronze transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="relative max-h-full max-w-4xl flex flex-col items-center"
              >
                <div className="rounded-[20px] bg-white p-2 sm:p-3 border border-[#E5DDD0] shadow-[0_24px_70px_rgba(38,28,15,0.16)]">
                  <img
                    src={activeSlide.image}
                    alt={activeSlide.title}
                    className="max-h-[60vh] w-auto rounded-[14px] object-contain"
                  />
                </div>
                <div className="mt-4 text-center max-w-xl">
                  <p className="text-[13px] sm:text-sm text-umber">{activeSlide.snippet}</p>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-mono text-bronze">
                    <MapPin className="w-3.5 h-3.5" />
                    {activeSlide.location}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            <button
              type="button"
              onClick={() => onSelectIndex((activeIndex + 1) % slides.length)}
              aria-label="Next photo"
              className="absolute right-3 sm:right-6 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/95 border border-[#DFD5C5] text-espresso shadow-md hover:border-champagne hover:text-bronze transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Bottom Porcelain Filmstrip Selector */}
          <div className="px-5 py-4 border-t border-[#E5DDD0] bg-white/85 backdrop-blur-md">
            <div className="flex items-center justify-center gap-2.5 overflow-x-auto no-scrollbar">
              {slides.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => onSelectIndex(idx)}
                  className={`relative h-14 w-20 rounded-xl overflow-hidden border transition-all shrink-0 cursor-pointer ${
                    idx === activeIndex
                      ? "border-bronze ring-2 ring-champagne/45 opacity-100 scale-[1.03]"
                      : "border-[#E5DDD0] opacity-55 hover:opacity-95"
                  }`}
                >
                  <img
                    src={s.thumb}
                    alt={s.title}
                    style={{ objectPosition: s.objectPosition || "50% 25%" }}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
