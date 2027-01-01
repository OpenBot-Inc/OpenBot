import { CopyCommand } from "@/components/ui/CopyCommand";
import { Section, SectionHeading } from "@/components/ui/Section";
import { forkSteps } from "@/content/project";

export function ForkSteps() {
  return (
    <Section>
      <div className="grid gap-14 lg:grid-cols-[4fr_7fr] lg:gap-16">
        <SectionHeading title="Make it yours in four steps" className="lg:sticky lg:top-16 lg:self-start">
          Nobody has to approve your version. Fork the project and change whatever you like.
        </SectionHeading>
        <ol className="space-y-10">
          {forkSteps.map((step, index) => (
            <li key={step.title} className="grid grid-cols-[56px_1fr] gap-x-5">
              <span aria-hidden="true" className="grid size-14 place-items-center rounded-full bg-tomato font-display text-2xl">
                {index + 1}
              </span>
              <div className="min-w-0">
                <h3 className="font-display text-2xl md:text-[28px]">{step.title}</h3>
                <p className="mt-1.5 mb-4 text-lg text-muted">{step.body}</p>
                <CopyCommand command={step.command} />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
