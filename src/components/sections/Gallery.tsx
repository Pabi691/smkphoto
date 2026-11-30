import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Maximize2, MapPin } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { GALLERY, type GalleryItem } from "@/data/content";
import { cn } from "@/lib/utils";

const FILTERS = [
  "All",
  "Weddings",
  "Family",
  "Newborn",
  "Schools",
  "Photobooth & Postbox",
] as const;

interface GalleryProps {
  onOpenGalleryItem: (items: GalleryItem[], index: number) => void;
}

export function Gallery({ onOpenGalleryItem }: GalleryProps) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");

  const filtered = useMemo(() => {
    if (filter === "All") return GALLERY;
    return GALLERY.filter((g) => g.tag === filter);
  }, [filter]);

  return (
    <section
      id="gallery"
      className="mx-auto max-w-[1380px] scroll-mt-24 px-5 sm:px-8 py-20 md:py-28"
    >
      <SectionHeading
        kicker="The portfolio"
        title={
          <>
            Moments, <span className="italic text-bronze">framed</span>
          </>
        }
        sub="Authentic photography from real weddings, families, newborns, schools and celebrations across Glasgow and Scotland. Click any frame to inspect full-screen."
      />

      {/* Interactive Filter Pill Bar matching Hero Switcher */}
      <div className="mb-10 flex justify-center">
        <div className="inline-flex flex-wrap justify-center gap-1.5 rounded-2xl bg-white/90 border border-[#E5DDD0] p-1.5 shadow-sm">
          {FILTERS.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={cn(
                  "relative rounded-xl px-4 py-2 text-[13px] sm:text-sm font-medium transition-colors cursor-pointer",
                  active ? "text-espresso font-semibold" : "text-stone hover:text-espresso"
                )}
              >
                {active && (
                  <motion.div
                    layoutId="galleryFilterTab"
                    transition={{ type: "spring", stiffness: 340, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-champagne/20 border border-champagne/60"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Responsive Editorial Bento Grid */}
      <div className="grid auto-rows-[200px] grid-cols-2 gap-3.5 md:grid-cols-4 md:gap-4">
        {filtered.map((g, i) => (
          <motion.figure
            layout
            key={`${g.img}-${g.title}`}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: Math.min(i * 0.04, 0.25) }}
            onClick={() => onOpenGalleryItem(filtered, i)}
            className={cn(
              "group relative cursor-pointer overflow-hidden rounded-[20px] border border-[#E5DDD0] bg-white p-1.5 shadow-[0_12px_34px_-16px_rgba(38,28,15,0.14)] transition-all duration-300 hover:-translate-y-1 hover:border-champagne hover:shadow-[0_20px_50px_-14px_rgba(155,113,55,0.24)]",
              filter === "All" && g.span === "tall" && "row-span-2",
              filter === "All" && g.span === "wide" && "col-span-2"
            )}
          >
            <div className="relative size-full overflow-hidden rounded-[14px]">
              <img
                src={g.img}
                alt={`${g.title} — ${g.location}`}
                loading="lazy"
                style={{ objectPosition: g.objectPosition || "50% 25%" }}
                className="size-full object-cover transition-transform [transition-duration:1100ms] ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1B1713]/80 via-[#1B1713]/10 to-transparent opacity-0 transition-opacity duration-400 group-hover:opacity-100" />

              <span className="absolute top-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-espresso opacity-0 scale-90 transition-all duration-300 group-hover:opacity-100 group-hover:scale-100 shadow-sm">
                <Maximize2 className="w-3.5 h-3.5" />
              </span>

              <figcaption className="absolute bottom-3.5 left-4 right-4 translate-y-2 opacity-0 transition-all duration-400 group-hover:translate-y-0 group-hover:opacity-100">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#EAD2AC]">
                  {g.tag}
                </span>
                <div className="font-serif text-xl italic text-white leading-tight mt-0.5">
                  {g.title}
                </div>
                <div className="mt-1 inline-flex items-center gap-1 text-xs text-white/85">
                  <MapPin className="w-3.5 h-3.5 text-[#EAD2AC]" />
                  {g.location}
                </div>
              </figcaption>
            </div>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}
