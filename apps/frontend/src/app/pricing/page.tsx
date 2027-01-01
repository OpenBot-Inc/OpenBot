import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { LicenseRules } from "@/components/sections/LicenseRules";
import { Questions } from "@/components/sections/Questions";
import { ButtonLink } from "@/components/ui/Button";
import { Section, SectionHeading } from "@/components/ui/Section";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Pricing",
  description: "OpenBot is free for non-commercial servers. There are no paid plans.",
};

export default function PricingPage() {
  return (
    <>
      <PageHero title="It costs nothing" intro="There is one version of OpenBot, and it has every part in it. There are no paid plans, and the license doesn't let anyone add them." />
      <Section>
        <div className="grid items-center gap-10 rounded-[32px] bg-marigold p-8 md:grid-cols-[auto_1fr] md:gap-16 md:p-14">
          <p className="font-display text-[130px] leading-[.8] md:text-[220px]">$0</p>
          <div>
            <h2 className="font-display text-3xl md:text-[40px]">What you might pay for</h2>
            <p className="mt-4 max-w-lg text-lg leading-relaxed">
              You run OpenBot yourself, so you need a computer or a server to run it on. If you rent one, that bill is between you and your host. None of it goes to OpenBot.
            </p>
          </div>
        </div>
      </Section>
      <Section tone="dim">
        <SectionHeading title="The deal" className="mb-12">
          Free has conditions. These are the ones that matter.
        </SectionHeading>
        <LicenseRules />
        <ButtonLink href={site.license} variant="outline" className="mt-8">
          Read the full license
        </ButtonLink>
      </Section>
      <Section>
        <SectionHeading title="Before you ask" className="mb-10" />
        <Questions limit={4} />
      </Section>
    </>
  );
}
