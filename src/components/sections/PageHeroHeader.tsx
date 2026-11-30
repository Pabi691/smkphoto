import { Link } from "react-router-dom";
import { mediaUrl } from "@/lib/media";
import { motion } from "framer-motion";
import { ArrowRight, ChevronRight } from "lucide-react";
import { MagneticWrapper, TiltSpotlightCard } from "@/components/ui/LuxuryPrimitives";

interface PageHeroHeaderProps {
  kicker: string;
  title: React.ReactNode;
  description: string;
  image: string;
  breadcrumbLabel: string;
  ctaLabel?: string;
  onCtaClick?: () => void;
}

export function PageHeroHeader({
  kicker,
  title,
  description,
  image,
  breadcrumbLabel,
  ctaLabel = "Check Your Date",
  onCtaClick,
}: PageHeroHeaderProps) {
  return (
    <section className="mx-auto max-w-[1380px] px-5 sm:px-8 pt-28 sm:pt-34 pb-14">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 inline-flex items-center gap-1.5 rounded-full bg-white/90 border border-[#E5DDD0] px-3.5 py-1.5 text-xs font-mono text-stone shadow-sm"
          >
            <Link to="/" className="hover:text-bronze transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-bronze" />
            <span className="text-espresso font-medium">{breadcrumbLabel}</span>
          </nav>

          <div>
            <span className="font-mono text-xs sm:text-[13px] font-semibold uppercase tracking-[0.2em] text-bronze">
              {kicker}
            </span>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 font-serif text-[clamp(2.5rem,5vw,4.1rem)] font-normal leading-[1.04] tracking-tight text-espresso"
          >
            {title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="mt-5 max-w-2xl text-base leading-relaxed text-umber border-l-2 border-champagne pl-4"
          >
            {description}
          </motion.p>

          {onCtaClick && (
            <div className="mt-7 flex flex-wrap gap-3">
              <MagneticWrapper strength={0.16}>
                <button
                  type="button"
                  onClick={onCtaClick}
                  className="group relative overflow-hidden inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#DFC191] via-[#ECD4AD] to-[#CDA467] border border-[#B88B4A]/45 px-7 py-3.5 text-[13px] sm:text-sm font-semibold uppercase tracking-[0.14em] text-espresso shadow-md hover:brightness-105 transition-all cursor-pointer"
                >
                  <span
                    aria-hidden="true"
                    className="animate-sheen pointer-events-none absolute inset-y-0 w-14 bg-gradient-to-r from-transparent via-white/60 to-transparent"
                  />
                  <span className="relative z-10">{ctaLabel}</span>
                  <ArrowRight className="relative z-10 w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
              </MagneticWrapper>
              <Link
                to="/gallery"
                className="inline-flex items-center gap-2 rounded-full bg-white/90 border border-[#DED4C4] px-6 py-3.5 text-[13px] sm:text-sm font-semibold uppercase tracking-[0.14em] text-espresso hover:border-champagne transition-colors"
              >
                View Portfolio
              </Link>
            </div>
          )}
        </div>

        <div className="lg:col-span-5">
          <TiltSpotlightCard beam innerClassName="bg-linen">
            <div className="relative h-[300px] sm:h-[360px] w-full overflow-hidden">
              <img
                src={mediaUrl(image)}
                alt={breadcrumbLabel}
                className="h-full w-full object-cover object-[50%_25%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1B1713]/45 via-transparent to-transparent" />
            </div>
          </TiltSpotlightCard>
        </div>
      </div>
    </section>
  );
}
