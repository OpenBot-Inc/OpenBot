import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { PartsCatalogue } from "@/components/sections/PartsCatalogue";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Parts list",
  description: "Every feature planned for OpenBot, grouped by part.",
};

export default function PartsPage() {
  return (
    <>
      <PageHero title="The parts list" intro="Every feature planned for OpenBot. Nothing here has shipped yet, so all of it is open for someone to build." />
      <Section>
        <PartsCatalogue />
      </Section>
    </>
  );
}
