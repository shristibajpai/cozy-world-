import { cn } from "@/lib/utils";

interface AvatarProps {
  emoji: string;
  size?: "sm" | "md" | "lg" | "xl";
  ring?: boolean;
  className?: string;
}

export function Avatar({ emoji, size = "md", ring = false, className }: AvatarProps) {
  const sizes = {
    sm: "h-8 w-8 text-base",
    md: "h-10 w-10 text-lg",
    lg: "h-14 w-14 text-2xl",
    xl: "h-20 w-20 text-4xl",
  };

  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full bg-[var(--color-accent-soft)]",
        sizes[size],
        ring && "ring-2 ring-[var(--color-accent)] ring-offset-2 ring-offset-[var(--color-bg)]",
        className
      )}
      aria-hidden
    >
      {emoji}
    </div>
  );
}
