import { Star } from "lucide-react";
import { BlurFade } from "@/components/magic/BlurFade";
import { NumberTicker } from "@/components/magic/NumberTicker";
import { SpotlightCard } from "@/components/magic/SpotlightCard";
import { TiltSpotlightCard } from "@/components/ui/LuxuryPrimitives";
import { PILLARS, TESTIMONIALS } from "@/data/content";

export function About() {
  return (
    <>
      <section
        id="about"
        className="mx-auto max-w-[1380px] scroll-mt-24 px-5 sm:px-8 py-20 md:py-28"
      >
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <BlurFade className="relative">
              <TiltSpotlightCard beam innerClassName="bg-white p-2">
                <div className="relative overflow-hidden rounded-[16px]">
                  <img
                    src="/img/wedding-garden.webp"
                    alt="SMK Photographics Scottish castle garden portrait"
                    className="aspect-[4/5] w-full object-cover"
                  />
                </div>
              </TiltSpotlightCard>
              <div className="absolute -bottom-5 right-4 rounded-2xl bg-gradient-to-br from-[#DFC191] via-[#ECD4AD] to-[#CDA467] border border-[#B88B4A]/40 px-6 py-4 text-center text-espresso shadow-[0_20px_44px_-14px_rgba(155,113,55,0.45)] md:right-6">
                <div className="font-serif text-4xl font-semibold leading-none">
                  <NumberTicker value={30} suffix="+" />
                </div>
                <div className="mt-1 text-xs font-semibold uppercase tracking-[0.1em]">
                  years of
                  <br />
                  storytelling
                </div>
              </div>
            </BlurFade>
          </div>

          <div className="lg:col-span-7">
            <BlurFade>
              <span className="font-mono text-xs sm:text-[13px] font-medium uppercase tracking-[0.22em] sm:tracking-[0.28em] text-bronze">
                Our vision &amp; mission
              </span>
            </BlurFade>
            <BlurFade delay={0.1}>
              <h2 className="mt-4 font-serif text-[clamp(2rem,4vw,3.4rem)] font-medium leading-[1.08] text-espresso">
                Turning memories into <span className="italic text-bronze">everlasting</span>{" "}
                remembrances.
              </h2>
            </BlurFade>
            <BlurFade delay={0.15}>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-umber">
                Welcome to SMK Photographics. Every moment of your life — big or small — is special
                and deserves to be captured with emotion and artistry. Operating from our Mount
                Florida studio in Glasgow, Steve &amp; Teresa travel across South Lanarkshire, Loch
                Lomond and all of Scotland to tell your story with warmth and quiet craft.
              </p>
            </BlurFade>

            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              {PILLARS.map((p, i) => (
                <BlurFade key={p.title} delay={0.16 + i * 0.07}>
                  <SpotlightCard className="p-5 h-full">
                    <span className="font-mono text-xs text-bronze">0{i + 1}</span>
                    <h4 className="mt-1.5 font-serif text-xl font-semibold text-espresso">
                      {p.title}
                    </h4>
                    <p className="mt-2 text-sm text-umber leading-relaxed">{p.body}</p>
                  </SpotlightCard>
                </BlurFade>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Dedicated Testimonials Section (#testimonials) */}
      <section
        id="testimonials"
        className="scroll-mt-24 border-y border-[#E5DDD0] bg-linen/55 py-20 md:py-24"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="font-mono text-xs sm:text-[13px] font-medium uppercase tracking-[0.22em] sm:tracking-[0.28em] text-bronze">
                Kind Words · 130+ 5★ Reviews
              </span>
              <h2 className="mt-3 font-serif text-[clamp(2rem,4vw,3.3rem)] font-medium leading-[1.08] text-espresso">
                Loved by couples &amp; <span className="italic text-bronze">families</span> across
                Scotland
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white border border-[#E5DDD0] px-4 py-2 shadow-sm self-start">
              <div className="flex items-center gap-0.5 text-bronze">
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} className="w-3.5 h-3.5 fill-champagne text-bronze" />
                ))}
              </div>
              <span className="text-[13px] sm:text-sm font-semibold text-espresso">5.0 Rated Studio</span>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TESTIMONIALS.map((t, i) => (
              <BlurFade key={t.couple} delay={0.07 * i} className="h-full">
                <TiltSpotlightCard innerClassName="flex flex-col justify-between p-6 bg-white">
                  <div>
                    <div className="flex items-center gap-0.5 mb-4">
                      {[...Array(5)].map((_, idx) => (
                        <Star key={idx} className="w-3.5 h-3.5 fill-champagne text-bronze" />
                      ))}
                    </div>
                    <p className="text-sm leading-relaxed text-umber italic">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#EFE8DC]">
                    <div className="font-serif text-lg font-semibold text-espresso">
                      {t.couple}
                    </div>
                    <div className="font-mono text-xs uppercase tracking-[0.12em] text-bronze mt-0.5">
                      {t.service}
                    </div>
                  </div>
                </TiltSpotlightCard>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
