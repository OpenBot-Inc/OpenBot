import { Robot } from "@/components/illustrations/Robot";
import { SealedBox } from "@/components/illustrations/SealedBox";
import { Section } from "@/components/ui/Section";
import type { PartId } from "@/content/types";

const shown = new Set<PartId>(["moderation", "leveling", "dashboard"]);

export function WhyOpen() {
  return (
    <Section>
      <div className="grid gap-16 md:grid-cols-2 md:gap-12">
        <div>
          <SealedBox className="h-64 md:h-80" />
          <h2 className="mt-8 font-display text-3xl md:text-[40px]">Most bots come sealed</h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-muted">
            They all claim to be all-in-one. Then the one feature you need is missing, and you can&rsquo;t add it because you don&rsquo;t have the source.
          </p>
        </div>
        <div>
          <Robot installed={shown} className="h-64 md:h-80" />
          <h2 className="mt-8 font-display text-3xl md:text-[40px]">This one comes with a screwdriver</h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-muted">
            All of OpenBot&rsquo;s code is public. If you can program, you can pull out a feature, rewrite it or build a new one.
          </p>
        </div>
      </div>
    </Section>
  );
}
