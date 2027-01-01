import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

const variants = {
  primary: "bg-marigold text-ink hover:bg-[#ffcd5c]",
  ghost: "bg-paper/12 text-paper hover:bg-paper/22",
  ink: "bg-ink text-paper hover:bg-board",
  outline: "border-2 border-ink/20 text-ink hover:border-ink",
};
const sizes = {
  sm: "h-10 px-4 text-[15px]",
  md: "h-13 px-6 text-base",
};

type ButtonLinkProps = ComponentProps<typeof Link> & {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
};

/** A link styled as a button. External links open in the same tab. */
export function ButtonLink({ variant = "primary", size = "md", className, ...props }: ButtonLinkProps) {
  return (
    <Link
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition active:scale-[.97]",
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    />
  );
}
