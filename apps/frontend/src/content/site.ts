import type { NavItem } from "./types";

export const site = {
  name: "OpenBot",
  tagline: "The Discord bot with the lid off",
  description:
    "A source-available Discord bot written in Rust. Take out what you don't want, add what's missing, and run it yourself.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  repo: "https://github.com/OpenBot-Inc/OpenBot",
  issues: "https://github.com/OpenBot-Inc/OpenBot/issues",
  license: "https://github.com/OpenBot-Inc/OpenBot/blob/main/LICENSE.md",
} as const;

export const announcement = {
  text: "OpenBot is just getting started, and there's plenty to build.",
  action: { label: "See what's open", href: "/status" },
};

export const navigation: NavItem[] = [
  {
    label: "Resources",
    href: "/resources",
    children: [
      { label: "Parts list", href: "/resources/parts", description: "Every planned feature, searchable" },
      { label: "Architecture", href: "/resources/architecture", description: "How the three apps fit together" },
      { label: "Contributing", href: "/resources/contributing", description: "From fork to pull request" },
      { label: "Questions", href: "/resources/questions", description: "Short answers about the project" },
    ],
  },
  { label: "Pricing", href: "/pricing" },
  { label: "Status", href: "/status" },
];
