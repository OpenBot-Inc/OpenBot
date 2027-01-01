import { ButtonLink } from "@/components/ui/Button";
import { Section, SectionHeading } from "@/components/ui/Section";
import { site } from "@/content/site";
import { LicenseRules } from "./LicenseRules";

export function LicenseSection() {
  return (
    <Section tone="dim">
      <SectionHeading title="Free to use, not for sale" className="mb-12">
        The short version of the license. The full text has all the terms.
      </SectionHeading>
      <LicenseRules />
      <ButtonLink href={site.license} variant="outline" className="mt-8">
        Read the full license
      </ButtonLink>
    </Section>
  );
}
