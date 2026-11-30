import { BlurFade } from "@/components/magic/BlurFade";

export function QuoteBand() {
  return (
    <section className="border-y border-[#E5DDD0] bg-linen/70">
      <div className="mx-auto max-w-4xl px-6 py-20 text-center md:py-28">
        <BlurFade>
          <span className="font-serif text-7xl leading-[0.2] text-bronze">“</span>
        </BlurFade>
        <BlurFade delay={0.1}>
          <p className="mt-6 font-serif text-[clamp(1.6rem,3.2vw,2.75rem)] font-normal leading-[1.3] text-espresso">
            We are not photographers, we are storytellers. Every photograph captures a moment in
            time — tell us your story, and the rest will follow.
          </p>
        </BlurFade>
        <BlurFade delay={0.2}>
          <cite className="mt-7 block font-mono text-xs sm:text-[13px] uppercase not-italic tracking-[0.18em] text-bronze">
            — Steve &amp; Teresa McKenna · SMK Photographics, Glasgow
          </cite>
        </BlurFade>
      </div>
    </section>
  );
}
