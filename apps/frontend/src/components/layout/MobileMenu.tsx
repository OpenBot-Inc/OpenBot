"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { navigation, site } from "@/content/site";

/** Full-screen menu for small screens. The dialog element handles focus and Escape. */
export function MobileMenu() {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-label="Open menu"
        onClick={() => dialog.current?.showModal()}
        className="grid size-11 place-items-center rounded-full bg-paper/12"
      >
        <Menu className="size-5" />
      </button>
      <dialog ref={dialog} aria-label="Menu" className="m-0 h-dvh max-h-none w-full max-w-none bg-board-deep text-paper">
        <div className="wrap py-5">
          <div className="flex justify-end">
            <button type="button" aria-label="Close menu" onClick={close} className="grid size-11 place-items-center rounded-full bg-paper/12">
              <X className="size-5" />
            </button>
          </div>
          <ul className="mt-4 space-y-5">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={close} className="font-display text-4xl">
                  {item.label}
                </Link>
                {item.children && (
                  <ul className="mt-3 space-y-1">
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link href={child.href} onClick={close} className="block py-2 text-lg opacity-85">
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
            <li>
              <a href={site.repo} className="font-display text-4xl text-marigold">
                GitHub
              </a>
            </li>
          </ul>
        </div>
      </dialog>
    </div>
  );
}
