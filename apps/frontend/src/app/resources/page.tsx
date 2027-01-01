import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/ui/Section";
import { navigation } from "@/content/site";

export const metadata: Metadata = {
  title: "Resources",
  description: "The parts list, the architecture, the contributing guide and common questions.",
};

const colors = ["bg-marigold", "bg-sky", "bg-mint", "bg-rose"];
const pages = navigation.find((item) => item.href === "/resources")?.children ?? [];

export default function ResourcesPage() {
  return (
    <>
      <PageHero title="Everything in the drawer" intro="Short guides to what OpenBot will do, how it's put together and how you can help." />
      <Section>
        <ul className="grid gap-5 md:grid-cols-2">
          {pages.map((page, index) => (
            <li key={page.href}>
              <Link href={page.href} className={`group flex h-full min-h-60 flex-col justify-between rounded-3xl p-8 ${colors[index % colors.length]}`}>
                <ArrowRight aria-hidden="true" className="size-9 self-end transition-transform group-hover:translate-x-1.5" strokeWidth={2.5} />
                <span>
                  <span className="block font-display text-4xl">{page.label}</span>
                  <span className="mt-1.5 block text-lg font-medium">{page.description}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
