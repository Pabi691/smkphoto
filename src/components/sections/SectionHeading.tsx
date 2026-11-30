import { BlurFade } from "@/components/magic/BlurFade";
import { cn } from "@/lib/utils";

export function SectionHeading({
  kicker,
  title,
  sub,
  center = true,
  className,
}: {
  kicker: string;
  title: React.ReactNode;
  sub?: string;
  center?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("mb-14 max-w-2xl md:mb-18", center && "mx-auto text-center", className)}>
      <BlurFade>
        <span className="inline-flex items-center gap-2 font-mono text-xs sm:text-[13px] font-medium uppercase tracking-[0.22em] sm:tracking-[0.28em] text-bronze">
          {kicker}
        </span>
      </BlurFade>
      <BlurFade delay={0.1}>
        <h2 className="mt-4 font-serif text-[clamp(2.3rem,4.8vw,3.9rem)] font-medium leading-[1.04] tracking-tight text-espresso">
          {title}
        </h2>
      </BlurFade>
      {sub && (
        <BlurFade delay={0.2}>
          <p className={cn("mt-4 text-[clamp(0.95rem,1.25vw,1.05rem)] text-umber leading-relaxed", center && "mx-auto max-w-xl")}>
            {sub}
          </p>
        </BlurFade>
      )}
    </div>
  );
}
