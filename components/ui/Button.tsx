import { cn } from "@/lib/cn";

type ButtonVariant =
  | "primary"
  | "accent"
  | "outline"
  | "secondary"
  | "ghost"
  | "on-night-primary"
  | "on-night-outline";

type ButtonSize = "sm" | "default" | "lg" | "xl";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-primary-foreground shadow-btn-primary hover:bg-primary/90 active:scale-[0.98]",
  accent:
    "bg-accent-strong text-accent-foreground hover:bg-accent-strong/90 active:scale-[0.98]",
  outline:
    "border-2 border-primary/25 bg-primary/5 text-primary hover:bg-primary/10 active:scale-[0.98]",
  secondary:
    "bg-secondary text-secondary-foreground hover:bg-secondary/80 active:scale-[0.98]",
  ghost:
    "bg-transparent text-foreground hover:bg-muted active:scale-[0.98]",
  "on-night-primary":
    "bg-white text-primary hover:bg-white/90 active:scale-[0.98]",
  "on-night-outline":
    "border border-white/25 bg-transparent text-white hover:bg-white/10 active:scale-[0.98]",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-9 rounded-md px-3.5 text-sm",
  default: "h-10 rounded-md px-5 text-sm",
  lg: "h-11 rounded-lg px-6 text-base",
  xl: "h-12 rounded-lg px-7 text-base font-bold",
};

export function buttonClasses(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "default",
  className?: string
): string {
  return cn(
    "inline-flex items-center justify-center gap-2 whitespace-nowrap font-semibold transition-all duration-150 ease-out cursor-pointer disabled:pointer-events-none disabled:opacity-50",
    variantClasses[variant],
    sizeClasses[size],
    className
  );
}
