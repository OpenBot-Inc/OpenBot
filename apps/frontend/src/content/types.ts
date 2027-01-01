import type { LucideIcon } from "lucide-react";

export type NavLink = { label: string; href: string; description?: string };
export type NavItem = NavLink & { children?: NavLink[] };

export type PartId = "moderation" | "community" | "leveling" | "music" | "dashboard";

export type ChatLine = {
  author: string;
  /** Set for messages sent by OpenBot. */
  bot?: boolean;
  text: string;
  /** Optional box under the message, for structured replies. */
  card?: { title: string; body: string; progress?: number };
};

/** A feature group of the bot, shown as a cartridge across the site. */
export type Part = {
  id: PartId;
  name: string;
  /** CSS colour, normally a token from globals.css. */
  color: string;
  icon: LucideIcon;
  summary: string;
  items: { name: string; description: string }[];
  demo: ChatLine[];
};

export type Progress = "in-progress" | "not-started" | "undecided";
