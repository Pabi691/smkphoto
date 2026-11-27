import { cn } from "@/lib/utils";

interface AuroraTextProps {
  children: React.ReactNode;
  className?: string;
}

/** Magic UI — animated aurora gradient text (tuned for light editorial alabaster). */
export function AuroraText({ children, className }: AuroraTextProps) {
  return (
    <span
      className={cn(
        "bg-[length:200%_auto] bg-clip-text text-transparent animate-aurora-text",
        "bg-[linear-gradient(110deg,#8A5E25,45%,#C89E62,55%,#7D5522)]",
        className
      )}
    >
      {children}
    </span>
  );
}
