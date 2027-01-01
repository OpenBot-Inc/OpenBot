"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { useId, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import type { NavItem } from "@/content/types";

/** Desktop menu. Opens on hover or click, closes on Escape, blur or navigation. */
export function NavDropdown({ item }: { item: NavItem }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const button = useRef<HTMLButtonElement>(null);

  return (
    <div
      className="relative"
      onPointerEnter={(event) => event.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(event) => event.pointerType === "mouse" && setOpen(false)}
      onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setOpen(false)}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          button.current?.focus();
        }
      }}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        // A mouse click arrives after hover has already opened the menu, so it only ever opens.
        // event.detail is 0 for keyboard activation, which toggles.
        onClick={(event) => setOpen(event.detail === 0 ? !open : true)}
        className="flex h-10 items-center gap-1.5 rounded-full px-4 font-semibold transition hover:bg-paper/12"
      >
        {item.label}
        <ChevronDown aria-hidden="true" className={cn("size-4 transition-transform", open && "rotate-180")} />
      </button>
      <div
        id={panelId}
        className={cn(
          "absolute top-full left-1/2 z-50 w-[340px] -translate-x-1/2 pt-3 transition duration-150",
          open ? "visible opacity-100" : "invisible -translate-y-1 opacity-0",
        )}
      >
        <ul className="on-paper rounded-2xl bg-paper p-2 text-ink shadow-[0_18px_50px_rgb(3_26_20/.4)]">
          {item.children?.map((child) => (
            <li key={child.href}>
              <Link href={child.href} onClick={() => setOpen(false)} className="block rounded-xl px-4 py-3 transition hover:bg-paper-dim">
                <span className="block font-bold">{child.label}</span>
                <span className="block text-[15px] text-muted">{child.description}</span>
              </Link>
            </li>
          ))}
          <li>
            <Link href={item.href} onClick={() => setOpen(false)} className="block rounded-xl px-4 py-3 font-semibold text-muted transition hover:bg-paper-dim hover:text-ink">
              All {item.label.toLowerCase()}
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
}
