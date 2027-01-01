import { ButtonLink } from "@/components/ui/Button";
import { Section, SectionHeading } from "@/components/ui/Section";
import { WiringDiagram } from "./WiringDiagram";

export function ThreeApps() {
  return (
    <Section tone="board">
      <SectionHeading title="Three apps, one repository" className="mb-12">
        Everything lives in the same place, so one pull request can change the bot, its API and the dashboard together.
      </SectionHeading>
      <WiringDiagram />
      <ButtonLink href="/resources/architecture" variant="ghost" className="mt-10">
        Read about the architecture
      </ButtonLink>
    </Section>
  );
}
