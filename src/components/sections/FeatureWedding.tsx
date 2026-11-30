import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check, MapPin } from "lucide-react";
import { BlurFade } from "@/components/magic/BlurFade";
import { TiltSpotlightCard } from "@/components/ui/LuxuryPrimitives";
import { VENUE_HIGHLIGHTS } from "@/data/content";

interface FeatureWeddingProps {
  onBookWedding: () => void;
}

export function FeatureWedding({ onBookWedding }: FeatureWeddingProps) {
  const [activeId, setActiveId] = useState(VENUE_HIGHLIGHTS[0].id);
  const activeVenue = VENUE_HIGHLIGHTS.find((v) => v.id === activeId) ?? VENUE_HIGHLIGHTS[0];

  return (
    <section className="mx-auto max-w-[1380px] px-5 sm:px-8 py-20 md:py-28">
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Left: Interactive 3D Venue Frame */}
        <div className="lg:col-span-6">
          <BlurFade>
            <TiltSpotlightCard beam innerClassName="bg-linen">
              <div className="relative h-[420px] sm:h-[500px] w-full overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeVenue.id}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0"
                  >
                    <img
                      src={activeVenue.img}
                      alt={`${activeVenue.name} wedding photography`}
                      className="size-full object-cover object-[50%_28%]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1B1713]/80 via-[#1B1713]/10 to-transparent" />
                  </motion.div>
                </AnimatePresence>

                <div className="absolute top-4 left-4 z-20 inline-flex items-center gap-1.5 rounded-full bg-white/90 backdrop-blur-md border border-[#E5DDD0] px-3.5 py-1.5 text-xs sm:text-[13px] font-medium text-espresso shadow-sm">
                  <MapPin className="w-3.5 h-3.5 text-bronze" />
                  <span>{activeVenue.area}</span>
                </div>

                <div className="absolute bottom-5 left-5 right-5 z-20">
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#EAD2AC]">
                    Featured Scottish Venue
                  </span>
                  <h3 className="mt-1 font-serif text-2xl sm:text-3xl font-medium text-white">
                    {activeVenue.name}
                  </h3>
                  <p className="mt-1 text-sm text-white/90 max-w-md">
                    {activeVenue.summary}
                  </p>
                </div>
              </div>
            </TiltSpotlightCard>
          </BlurFade>
        </div>

        {/* Right: Editorial Copy + Interactive Venue Selector */}
        <div className="lg:col-span-6">
          <BlurFade>
            <span className="font-mono text-xs sm:text-[13px] font-medium uppercase tracking-[0.22em] sm:tracking-[0.28em] text-bronze">
              Signature · Scottish Weddings
            </span>
          </BlurFade>
          <BlurFade delay={0.1}>
            <h2 className="mt-4 font-serif text-[clamp(2rem,3.6vw,3.3rem)] font-medium leading-[1.08] text-espresso">
              Trusted <span className="italic text-bronze">Glasgow &amp; Highland</span> wedding
              storytellers for over three decades.
            </h2>
          </BlurFade>
          <BlurFade delay={0.15}>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-umber">
              From Boturich Castle overlooking Loch Lomond to Boclair House, Sherbrooke Castle and
              Glasgow University Chapel, we know how to work with Scotland&apos;s light in every
              season — rain or sunshine.
            </p>
          </BlurFade>

          {/* Venue Switcher Tabs with layoutId */}
          <div className="mt-7 rounded-2xl bg-white/90 border border-[#E5DDD0] p-2 shadow-sm">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
              {VENUE_HIGHLIGHTS.map((v) => {
                const active = v.id === activeVenue.id;
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setActiveId(v.id)}
                    className={`relative rounded-xl px-3 py-2 text-xs sm:text-[13px] font-medium transition-colors cursor-pointer ${
                      active ? "text-espresso font-semibold" : "text-stone hover:text-espresso"
                    }`}
                  >
                    {active && (
                      <motion.div
                        layoutId="activeVenueTab"
                        transition={{ type: "spring", stiffness: 340, damping: 30 }}
                        className="absolute inset-0 rounded-xl bg-champagne/20 border border-champagne/60"
                      />
                    )}
                    <span className="relative z-10 block truncate">{v.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <ul className="mt-6 space-y-3">
            {activeVenue.highlights.map((pt) => (
              <li key={pt} className="flex items-start gap-3 text-[15px] text-espresso">
                <Check className="mt-0.5 size-4 shrink-0 text-bronze" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <button
              type="button"
              onClick={onBookWedding}
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#DFC191] via-[#ECD4AD] to-[#CDA467] border border-[#B88B4A]/45 px-7 py-3.5 text-[13px] sm:text-sm font-semibold uppercase tracking-[0.14em] text-espresso shadow-md hover:brightness-105 transition-all cursor-pointer"
            >
              <span>Check Your Wedding Date</span>
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
