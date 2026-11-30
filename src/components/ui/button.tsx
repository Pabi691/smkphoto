import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-[13px] sm:text-sm font-medium uppercase tracking-[0.14em] transition-all duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne/50 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        solid: "bg-champagne text-charcoal hover:bg-ivory hover:shadow-[0_10px_40px_-10px_rgba(199,173,145,0.6)]",
        line: "border border-ivory/40 text-ivory hover:border-ivory hover:bg-ivory/5",
        ghost: "border border-white/15 text-ivory hover:border-champagne hover:bg-champagne hover:text-charcoal",
        link: "text-champagne hover:text-ivory underline-offset-4",
      },
      size: {
        default: "h-12 px-7",
        lg: "h-14 px-9 text-sm",
        sm: "h-10 px-5",
      },
    },
    defaultVariants: { variant: "solid", size: "default" },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button ref={ref} className={cn(buttonVariants({ variant, size, className }))} {...props} />
  )
);
Button.displayName = "Button";

export { Button, buttonVariants };
