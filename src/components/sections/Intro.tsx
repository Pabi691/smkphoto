import { BlurFade } from "@/components/magic/BlurFade";
import { NumberTicker } from "@/components/magic/NumberTicker";
import { TiltSpotlightCard } from "@/components/ui/LuxuryPrimitives";
import { BRAND } from "@/data/content";

const STATS = [
  { value: 30, suffix: "+", label: "Years behind the lens" },
  { value: 5, suffix: "", label: "Signature services" },
  { value: 130, suffix: "+", label: "Five-star couple reviews" },
  { value: 100, suffix: "%", label: "Scotland covered" },
];

export function Intro() {
  return (
    <section className="mx-auto max-w-[1380px] px-5 sm:px-8 py-20 md:py-28">
      <div className="grid items-end gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-6">
          <BlurFade>
            <span className="font-mono text-xs sm:text-[13px] font-medium uppercase tracking-[0.22em] sm:tracking-[0.28em] text-bronze">
              Est. Glasgow · {BRAND.founders}
            </span>
          </BlurFade>
          <BlurFade delay={0.1}>
            <h2 className="mt-4 font-serif text-[clamp(2rem,3.8vw,3.3rem)] font-medium leading-[1.1] text-espresso">
              Your story, <span className="italic text-bronze">beautifully</span> told — from the
              first look to the last dance.
            </h2>
          </BlurFade>
        </div>

        <div className="lg:col-span-6">
          <BlurFade delay={0.15}>
            <p className="max-w-xl text-[1.03rem] leading-relaxed text-umber border-l-2 border-champagne pl-5">
              At SMK Photographics, husband-and-wife team {BRAND.founders} turn fleeting moments
              into everlasting remembrances. Through passion, quiet craft and over three decades of
              experience in Glasgow and across Scotland, we photograph the people and milestones you
              hold most dear.
            </p>
          </BlurFade>
        </div>
      </div>

      {/* 3D Spotlight Stat Cards */}
      <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {STATS.map((s, i) => (
          <BlurFade key={s.label} delay={0.12 + i * 0.07}>
            <TiltSpotlightCard beam={i === 0} innerClassName="p-6 sm:p-7">
              <div className="font-mono text-xs uppercase tracking-[0.18em] text-stone">
                0{i + 1}
              </div>
              <div className="mt-2 font-serif text-[clamp(2.4rem,3.6vw,3.3rem)] font-semibold leading-none text-bronze">
                <NumberTicker value={s.value} suffix={s.suffix} />
              </div>
              <div className="mt-2.5 text-[13px] sm:text-sm font-medium uppercase tracking-[0.08em] text-umber">
                {s.label}
              </div>
            </TiltSpotlightCard>
          </BlurFade>
        ))}
      </div>
    </section>
  );
}
