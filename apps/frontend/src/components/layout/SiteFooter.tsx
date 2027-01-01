import Link from "next/link";
import { navigation, site } from "@/content/site";
import { Logo } from "./Logo";

const columns = [
  { title: "Resources", links: navigation.find((item) => item.children)?.children ?? [] },
  {
    title: "Project",
    links: [
      { label: "Pricing", href: "/pricing" },
      { label: "Status", href: "/status" },
      { label: "GitHub", href: site.repo },
      { label: "Issues", href: site.issues },
      { label: "License", href: site.license },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="bg-board-deep text-paper">
      <div className="wrap grid gap-12 py-16 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-xs leading-relaxed opacity-75">Built and maintained by its community. Nobody owns this bot but you.</p>
        </div>
        {columns.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <h2 className="font-display text-xl">{column.title}</h2>
            <ul className="mt-3">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="inline-block py-1.5 opacity-75 transition hover:opacity-100">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="wrap">
        <p className="border-t border-paper/20 py-6 text-[15px] opacity-75">© 2026 OpenBot contributors. Not affiliated with Discord.</p>
      </div>
    </footer>
  );
}
