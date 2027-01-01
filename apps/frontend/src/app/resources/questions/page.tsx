import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Questions } from "@/components/sections/Questions";
import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Questions",
  description: "Short answers about OpenBot, its license and how to help.",
};

export default function QuestionsPage() {
  return (
    <>
      <PageHero title="Fair questions" intro="Short answers about the project, the license and how to help." />
      <Section>
        <Questions />
        <p className="mt-12 mb-5 text-lg">Is yours missing?</p>
        <ButtonLink href={site.issues} variant="ink">
          Ask on GitHub
        </ButtonLink>
      </Section>
    </>
  );
}
