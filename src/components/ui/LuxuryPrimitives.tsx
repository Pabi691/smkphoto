import React, { useState, useEffect, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
} from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * MagneticWrapper — Subtle spring pull toward cursor on hover (21st.dev style)
 */
export function MagneticWrapper({
  children,
  className = "",
  strength = 0.22,
}: {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 20, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 260, damping: 20, mass: 0.4 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    x.set(offsetX * strength);
    y.set(offsetY * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      className={cn("inline-flex", className)}
    >
      {children}
    </motion.div>
  );
}

/**
 * FlipWords — Aceternity UI inspired smooth editorial word rotation
 * Uses a fixed-width inline container to prevent any layout shift (zero CLS)
 */
export function FlipWords({
  words,
  duration = 3200,
  className = "",
}: {
  words: string[];
  duration?: number;
  className?: string;
}) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, duration);
    return () => clearInterval(timer);
  }, [words.length, duration]);

  return (
    <span className={cn("relative inline-grid overflow-visible align-baseline", className)}>
      <span
        aria-hidden="true"
        className="col-start-1 row-start-1 invisible select-none font-serif italic font-normal pr-2"
      >
        Memories
      </span>
      <AnimatePresence mode="wait">
        <motion.span
          key={words[index]}
          initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -18, filter: "blur(8px)" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="col-start-1 row-start-1 font-serif italic font-normal text-bronze pr-2"
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/**
 * TiltSpotlightCard — Reusable 3D tilt + specular champagne glare card (Aceternity / 21st.dev style)
 */
export function TiltSpotlightCard({
  children,
  className = "",
  innerClassName = "",
  beam = false,
}: {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  beam?: boolean;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(mouseY, [0, 1], [3.5, -3.5]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-3.5, 3.5]), {
    stiffness: 180,
    damping: 22,
  });
  const glareX = useSpring(useTransform(mouseX, [0, 1], [0, 100]), {
    stiffness: 180,
    damping: 24,
  });
  const glareY = useSpring(useTransform(mouseY, [0, 1], [0, 100]), {
    stiffness: 180,
    damping: 24,
  });

  const glareBackground = useMotionTemplate`radial-gradient(380px circle at ${glareX}% ${glareY}%, rgba(200, 158, 98, 0.16), transparent 65%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    mouseX.set(Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)));
    mouseY.set(Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height)));
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <div style={{ perspective: 1100 }} className={cn("h-full", className)}>
      <motion.div
        ref={frameRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="group relative h-full rounded-[22px] p-[1.5px] overflow-hidden shadow-[0_16px_45px_-16px_rgba(38,28,15,0.14)] transition-shadow duration-300 hover:shadow-[0_24px_60px_-14px_rgba(155,113,55,0.22)]"
      >
        {beam && (
          <div
            aria-hidden="true"
            className="absolute inset-[-100%] animate-border-beam-spin opacity-80"
            style={{
              background:
                "conic-gradient(from 0deg, transparent 0deg, transparent 275deg, rgba(184,139,74,0.25) 305deg, #C89E62 335deg, #FFF8EC 350deg, transparent 360deg)",
            }}
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-[22px] border border-[#E5DDD0] pointer-events-none"
        />
        <div
          className={cn(
            "relative h-full w-full rounded-[20.5px] bg-white/95 overflow-hidden",
            innerClassName
          )}
        >
          <motion.div
            aria-hidden="true"
            style={{ background: glareBackground }}
            className="pointer-events-none absolute inset-0 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          />
          {children}
        </div>
      </motion.div>
    </div>
  );
}
