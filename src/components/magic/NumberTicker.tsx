import { useEffect, useRef } from "react";
import { useInView, useMotionValue, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

interface NumberTickerProps {
  value: number;
  direction?: "up" | "down";
  delay?: number;
  className?: string;
  suffix?: string;
}

/** Magic UI — NumberTicker: spring-animated counter. */
export function NumberTicker({ value, direction = "up", delay = 0, className, suffix = "" }: NumberTickerProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(direction === "down" ? value : 0);
  const springValue = useSpring(motionValue, { damping: 60, stiffness: 100 });
  const isInView = useInView(ref, { once: true, margin: "0px" });

  useEffect(() => {
    if (isInView) {
      const t = setTimeout(() => motionValue.set(direction === "down" ? 0 : value), delay * 1000);
      return () => clearTimeout(t);
    }
  }, [motionValue, isInView, delay, value, direction]);

  useEffect(
    () =>
      springValue.on("change", (latest) => {
        if (ref.current) ref.current.textContent = Intl.NumberFormat("en-US").format(Math.round(latest));
      }),
    [springValue]
  );

  return (
    <span className={cn("inline-block tabular-nums", className)}>
      <span ref={ref}>0</span>
      {suffix}
    </span>
  );
}
