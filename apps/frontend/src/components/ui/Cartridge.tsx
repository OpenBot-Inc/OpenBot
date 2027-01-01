import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";
import type { Part } from "@/content/types";

type CartridgeProps = { part: Part; className?: string };

/** A bot feature drawn as a physical cartridge lying on its side. */
export function Cartridge({ part, className }: CartridgeProps) {
  const Icon = part.icon;
  return (
    <span
      style={{ "--part": part.color } as CSSProperties}
      className={cn(
        "flex h-16 items-stretch gap-2 rounded-xl bg-(--part) p-2 pr-3 text-ink shadow-[inset_0_-5px_0_rgb(11_36_29/.18),0_5px_0_rgb(11_36_29/.22)]",
        className,
      )}
    >
      <span className="flex min-w-0 flex-1 items-center gap-2 rounded-md bg-paper px-2.5 mb-1">
        <Icon className="size-5 shrink-0" strokeWidth={2.4} aria-hidden="true" />
        <span className="text-left text-sm leading-tight font-semibold">{part.name}</span>
      </span>
      <span aria-hidden="true" className="flex flex-col justify-center gap-1 pb-1">
        {[0, 1, 2, 3].map((pin) => (
          <span key={pin} className="h-1 w-3 rounded-full bg-ink/30" />
        ))}
      </span>
    </span>
  );
}
