import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const tones = {
  paper: "on-paper bg-paper text-ink",
  dim: "on-paper bg-paper-dim text-ink",
  board: "bg-board text-paper",
  deep: "bg-board-deep text-paper",
};

type SectionProps = {
  tone?: keyof typeof tones;
  id?: string;
  className?: string;
  children: ReactNode;
};

/** A full-width page band with the standard vertical rhythm and container. */
export function Section({ tone = "paper", id, className, children }: SectionProps) {
  return (
    <section id={id} className={cn(tones[tone], "py-20 md:py-28", className)}>
      <div className="wrap">{children}</div>
    </section>
  );
}

type SectionHeadingProps = { title: ReactNode; children?: ReactNode; className?: string };

export function SectionHeading({ title, children, className }: SectionHeadingProps) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <h2 className="font-display text-4xl leading-[1.05] md:text-[56px]">{title}</h2>
      {children && <p className="mt-5 text-lg leading-relaxed opacity-80">{children}</p>}
    </div>
  );
}
