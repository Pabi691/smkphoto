import { useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/** 21st.dev / Aceternity style — light porcelain card with mouse-following champagne spotlight. */
export function SpotlightCard({
  children,
  className,
  spotlightColor = "rgba(200, 158, 98, 0.16)",
}: {
  children: ReactNode;
  className?: string;
  spotlightColor?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-[#E5DDD0] bg-white/90 shadow-[0_14px_40px_-18px_rgba(38,28,15,0.12)] backdrop-blur-sm transition-all duration-500 hover:-translate-y-0.5 hover:border-[#C89E62]/60 hover:shadow-[0_24px_54px_-16px_rgba(155,113,55,0.18)]",
        className
      )}
    >
      <div
        className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-500"
        style={{
          opacity,
          background: `radial-gradient(420px circle at ${pos.x}px ${pos.y}px, ${spotlightColor}, transparent 58%)`,
        }}
      />
      {children}
    </div>
  );
}
