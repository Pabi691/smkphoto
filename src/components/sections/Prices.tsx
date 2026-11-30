import { ArrowRight, Check } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { BlurFade } from "@/components/magic/BlurFade";
import { TiltSpotlightCard } from "@/components/ui/LuxuryPrimitives";
import { TIERS } from "@/data/content";
import { cn } from "@/lib/utils";

interface PricesProps {
  onRequestPackage: (serviceType: string) => void;
}

export function Prices({ onRequestPackage }: PricesProps) {
  return (
    <section
      id="prices"
      className="mx-auto max-w-[1380px] scroll-mt-24 px-5 sm:px-8 py-20 md:py-28"
    >
      <SectionHeading
        kicker="Transparent investment"
        title={
          <>
            Thoughtful packages, <span className="italic text-bronze">tailored</span> to you
          </>
        }
        sub="Every celebration is unique, so every package is shaped around your timeline and budget without compromising on quality."
      />

      <div className="grid gap-6 lg:grid-cols-3">
        {TIERS.map((t, i) => (
          <BlurFade key={t.title} delay={0.09 * i} className="h-full">
            <TiltSpotlightCard
              beam={t.featured}
              innerClassName={cn(
                "flex h-full flex-col p-8 sm:p-9",
                t.featured
                  ? "bg-[linear-gradient(165deg,#FFFDF9,#F6EFE2)]"
                  : "bg-white"
              )}
            >
              <span className="font-mono text-xs sm:text-[13px] font-semibold uppercase tracking-[0.16em] text-bronze">
                {t.kicker}
              </span>
              <h3 className="mt-3 font-serif text-[clamp(1.85rem,2.6vw,2.4rem)] font-medium text-espresso">
                {t.title}
              </h3>
              <p className="mt-3.5 text-sm leading-relaxed text-umber">{t.body}</p>
              <ul className="mt-7 flex-1 space-y-3.5">
                {t.items.map((it) => (
                  <li key={it} className="flex items-start gap-3 text-[14.5px] text-espresso">
                    <Check className="mt-0.5 size-4 shrink-0 text-bronze" />
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => {
                  const mapped = t.title.includes("Wedding")
                    ? "Wedding"
                    : t.title.includes("Family")
                    ? "Family"
                    : "Photobooth";
                  onRequestPackage(mapped);
                }}
                className={cn(
                  "mt-8 inline-flex items-center justify-center gap-2 rounded-full py-3.5 px-6 text-[13px] sm:text-sm font-semibold uppercase tracking-[0.14em] transition-all duration-300 cursor-pointer",
                  t.featured
                    ? "bg-gradient-to-r from-[#DFC191] via-[#ECD4AD] to-[#CDA467] border border-[#B88B4A]/45 text-espresso shadow-md hover:brightness-105"
                    : "bg-linen border border-[#DED4C4] text-espresso hover:border-champagne hover:bg-champagne/15"
                )}
              >
                <span>Request Price Guide</span>
                <ArrowRight className="size-4" />
              </button>
            </TiltSpotlightCard>
          </BlurFade>
        ))}
      </div>
    </section>
  );
}
