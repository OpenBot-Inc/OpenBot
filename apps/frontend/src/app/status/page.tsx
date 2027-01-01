import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { Section, SectionHeading } from "@/components/ui/Section";
import { StatusTag } from "@/components/ui/StatusTag";
import { apps, openDecisions } from "@/content/project";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Status",
  description: "What exists in OpenBot today, what doesn't, and what still needs deciding.",
};

export default function StatusPage() {
  return (
    <>
      <PageHero title="Early days" intro="There is no live bot to report uptime for yet. This page shows how far along each part of the project is." />
      <Section>
        <h2 className="font-display text-4xl md:text-[56px]">The three apps</h2>
        <ul className="mt-10">
          {apps.map((app) => (
            <li key={app.id} className="grid gap-x-8 gap-y-2 border-t-2 border-ink/12 py-7 last:border-b-2 md:grid-cols-[220px_1fr_auto] md:items-baseline">
              <h3 className="font-display text-2xl">{app.name}</h3>
              <p className="text-lg text-muted">{app.note}</p>
              <StatusTag progress={app.progress} />
            </li>
          ))}
        </ul>
      </Section>
      <Section tone="dim">
        <SectionHeading title="Still to be decided" className="mb-12">
          Both of these are open. If you have an opinion, open an issue and make the case.
        </SectionHeading>
        <div className="grid gap-5 md:grid-cols-2">
          {openDecisions.map((decision) => (
            <div key={decision.title} className="rounded-3xl bg-paper p-8">
              <StatusTag progress="undecided" />
              <h3 className="mt-5 font-display text-3xl">{decision.title}</h3>
              <p className="mt-2 text-lg leading-relaxed text-muted">{decision.body}</p>
            </div>
          ))}
        </div>
        <ButtonLink href={site.issues} variant="ink" className="mt-8">
          Open an issue
        </ButtonLink>
      </Section>
    </>
  );
}
