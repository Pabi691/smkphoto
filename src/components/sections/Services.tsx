import { Link } from "react-router-dom";
import { ArrowUpRight, Calendar } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { BlurFade } from "@/components/magic/BlurFade";
import { TiltSpotlightCard } from "@/components/ui/LuxuryPrimitives";
import { SERVICES, type ServiceItem } from "@/data/content";

const SERVICE_SLUG_MAP: Record<string, string> = {
  "wedding-photography": "/wedding-photography",
  "family-photography": "/family-photography",
  "baby-newborn": "/baby-photography",
  "schools-nurseries": "/school-nurseries",
  "photobooth-postbox": "/photobooth-postbox",
};

interface ServicesProps {
  onSelectService?: (service: ServiceItem) => void;
  onBookService: (categoryLabel: string) => void;
}

const featured = SERVICES[0];
const rest = SERVICES.slice(1);

export function Services({ onBookService }: ServicesProps) {
  return (
    <section
      id="services"
      className="mx-auto max-w-[1380px] scroll-mt-24 px-5 sm:px-8 py-20 md:py-28"
    >
      <SectionHeading
        kicker="What we create"
        title={
          <>
            Photography for <span className="italic text-bronze">every</span> chapter
          </>
        }
        sub="Five signature Glasgow & Scotland services — each with its own dedicated page, full inclusions, gallery and FAQs."
      />

      {/* Featured Signature Wedding Card */}
      <BlurFade>
        <TiltSpotlightCard beam innerClassName="bg-white">
          <div className="grid md:grid-cols-2">
            <div className="relative h-72 overflow-hidden md:h-[420px]">
              <img
                src={featured.img}
                alt={featured.title}
                className="size-full object-cover object-[50%_25%] transition-transform [transition-duration:1200ms] ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-transparent via-transparent to-white/95" />
            </div>
            <div className="relative flex flex-col justify-center gap-5 p-8 md:p-12 lg:p-14">
              <span className="font-mono text-xs sm:text-[13px] uppercase tracking-[0.18em] text-bronze font-semibold">
                {featured.n} — Signature Service
              </span>
              <h3 className="font-serif text-[clamp(2rem,3.2vw,3rem)] font-medium leading-tight text-espresso">
                {featured.title}
              </h3>
              <p className="max-w-md text-umber leading-relaxed">{featured.blurb}</p>
              <div className="mt-2 flex flex-wrap items-center gap-3">
                <Link
                  to={SERVICE_SLUG_MAP[featured.id]}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#DFC191] via-[#ECD4AD] to-[#CDA467] border border-[#B88B4A]/45 px-5 py-2.5 text-[13px] sm:text-sm font-semibold uppercase tracking-[0.12em] text-espresso shadow-sm hover:brightness-105 transition-all"
                >
                  <span>Explore Wedding Page</span>
                  <ArrowUpRight className="size-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => onBookService("Wedding")}
                  className="inline-flex items-center gap-2 rounded-full bg-linen border border-[#DED4C4] px-5 py-2.5 text-[13px] sm:text-sm font-medium uppercase tracking-[0.12em] text-espresso hover:border-champagne transition-colors cursor-pointer"
                >
                  <Calendar className="size-3.5 text-bronze" />
                  <span>Check Date</span>
                </button>
              </div>
            </div>
          </div>
        </TiltSpotlightCard>
      </BlurFade>

      {/* Grid of the Remaining 4 Services */}
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {rest.map((s, i) => (
          <BlurFade key={s.id} delay={0.07 * i} className="h-full">
            <TiltSpotlightCard innerClassName="flex flex-col h-full bg-white">
              <Link
                to={SERVICE_SLUG_MAP[s.id] || "/wedding-photography"}
                className="group flex h-full flex-col text-left"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={s.img}
                    alt={s.title}
                    loading="lazy"
                    className="size-full object-cover object-[50%_25%] transition-transform [transition-duration:1200ms] ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
                  <span className="absolute right-3.5 top-3.5 rounded-full bg-white/90 backdrop-blur-md border border-[#E5DDD0] px-2.5 py-0.5 font-mono text-xs font-semibold text-bronze shadow-sm">
                    {s.n}
                  </span>
                </div>
                <div className="flex flex-1 flex-col gap-3 p-6">
                  <h3 className="font-serif text-2xl font-medium leading-snug text-espresso group-hover:text-bronze transition-colors">
                    {s.title}
                  </h3>
                  <p className="flex-1 text-sm text-umber leading-relaxed">{s.blurb}</p>
                  <span className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.14em] text-bronze">
                    Open service page
                    <ArrowUpRight className="size-3.5 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </span>
                </div>
              </Link>
            </TiltSpotlightCard>
          </BlurFade>
        ))}
      </div>
    </section>
  );
}
