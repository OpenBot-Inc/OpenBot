import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { WiringDiagram } from "@/components/sections/WiringDiagram";
import { ButtonLink } from "@/components/ui/Button";
import { Section, SectionHeading } from "@/components/ui/Section";
import { apps } from "@/content/project";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Architecture",
  description: "How OpenBot's frontend, backend and bot fit together.",
};

export default function ArchitecturePage() {
  return (
    <>
      <PageHero title="How it’s wired" intro="OpenBot is a monorepo with three apps. Each has one job, and its README says what belongs there." />
      <Section tone="deep">
        <WiringDiagram />
      </Section>
      <Section>
        <SectionHeading title="Who does what" className="mb-10" />
        <div>
          {apps.map((app) => (
            <div key={app.id} className="grid gap-x-8 gap-y-4 border-t-2 border-ink/12 py-8 last:border-b-2 md:grid-cols-[1fr_1.4fr_200px]">
              <h3 className="font-display text-3xl">{app.name}</h3>
              <ul className="space-y-1.5 text-lg text-muted">
                {app.owns.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <ButtonLink href={`${site.repo}/tree/main/${app.path}`} variant="outline" size="sm" className="justify-self-start md:justify-self-end">
                Open {app.path}
              </ButtonLink>
            </div>
          ))}
        </div>
      </Section>
      <Section tone="dim">
        <SectionHeading title="The dashboard can hide a button. The backend decides.">
          Permission checks that protect data belong in the backend, never only in the browser. The bot token stays out of the frontend completely, because anyone who has it can control your bot.
        </SectionHeading>
      </Section>
    </>
  );
}
