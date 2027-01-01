import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { ForkSteps } from "@/components/sections/ForkSteps";
import { ButtonLink } from "@/components/ui/Button";
import { Section, SectionHeading } from "@/components/ui/Section";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contributing",
  description: "How to get a change into OpenBot, from fork to pull request.",
};

export default function ContributingPage() {
  return (
    <>
      <PageHero title="Pick up a tool" intro="Everyone is welcome to contribute. Small fixes can go straight to a pull request." />
      <ForkSteps />
      <Section tone="dim">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl md:text-[40px]">Planning something big?</h2>
            <p className="mt-4 mb-7 max-w-md text-lg leading-relaxed text-muted">
              Open an issue first, so the approach can be discussed before you write the code.
            </p>
            <ButtonLink href={site.issues} variant="ink">
              Open an issue
            </ButtonLink>
          </div>
          <div>
            <h2 className="font-display text-3xl md:text-[40px]">In the pull request</h2>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-muted">
              Explain what you changed and why. You keep the copyright to your work, and you agree to share it under the OpenBot License. Never commit a bot token.
            </p>
          </div>
        </div>
      </Section>
      <Section>
        <SectionHeading title="No Rust? No problem.">
          The website and the dashboard are TypeScript, and the database and data flow still need deciding. A well-argued issue helps as much as code right now.
        </SectionHeading>
      </Section>
    </>
  );
}
