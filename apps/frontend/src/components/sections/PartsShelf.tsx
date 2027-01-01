"use client";

import { type CSSProperties, useState } from "react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { parts } from "@/content/parts";
import type { PartId } from "@/content/types";
import { cn } from "@/lib/cn";

/** Features as a row of cartridges. One is pulled open at a time. */
export function PartsShelf() {
  const [open, setOpen] = useState<PartId>("community");

  return (
    <Section tone="dim">
      <SectionHeading title="Five parts on the shelf">
        This is the plan for the first version. None of it is set in stone, and none of it is finished yet.
      </SectionHeading>
      <div className="mt-12 flex flex-col gap-2.5 lg:h-[500px] lg:flex-row">
        {parts.map((part) => {
          const active = part.id === open;
          const Icon = part.icon;
          return (
            <div
              key={part.id}
              style={{ "--part": part.color } as CSSProperties}
              className={cn(
                "relative overflow-hidden rounded-3xl bg-(--part) transition-[flex-grow,filter] duration-500 ease-out lg:min-w-0 lg:basis-0",
                active ? "lg:grow-[6]" : "hover:brightness-105 lg:grow",
              )}
            >
              <h3>
                <button
                  type="button"
                  aria-expanded={active}
                  aria-controls={`shelf-${part.id}`}
                  onClick={() => setOpen(part.id)}
                  className={cn(
                    "flex w-full items-center gap-4 p-5 text-left -outline-offset-4! lg:items-start lg:p-7",
                    !active && "lg:absolute lg:inset-0 lg:h-full lg:flex-col lg:items-center lg:justify-between",
                  )}
                >
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-paper">
                    <Icon aria-hidden="true" className="size-6" strokeWidth={2.4} />
                  </span>
                  <span className={cn("font-display text-2xl leading-none whitespace-nowrap", active ? "lg:self-center lg:text-[40px]" : "lg:rotate-180 lg:text-[32px] lg:[writing-mode:vertical-rl]")}>
                    {part.name}
                  </span>
                </button>
              </h3>
              <div id={`shelf-${part.id}`} hidden={!active} className="animate-rise px-5 pb-7 lg:w-[620px] lg:px-7">
                <p className="max-w-md text-lg leading-snug font-medium md:text-xl">{part.summary}</p>
                <dl className="mt-7 grid gap-x-8 gap-y-5 sm:grid-cols-2">
                  {part.items.map((item) => (
                    <div key={item.name} className="border-t-2 border-ink/25 pt-2.5">
                      <dt className="font-bold">{item.name}</dt>
                      <dd className="text-[15px] leading-snug opacity-85">{item.description}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
