import { Robot } from "@/components/illustrations/Robot";
import { ButtonLink } from "@/components/ui/Button";
import { parts } from "@/content/parts";
import { site } from "@/content/site";

const everything = new Set(parts.map((part) => part.id));

/** The last band before the footer on every page. */
export function ClosingCall() {
  return (
    <section className="on-paper overflow-hidden bg-sky text-ink">
      <div className="wrap grid items-end gap-6 pt-20 md:grid-cols-[6fr_5fr]">
        <div className="pb-4 md:self-center md:pb-20">
          <h2 className="font-display text-5xl leading-none md:text-[72px]">Bring your own screwdriver</h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed font-medium md:text-xl">
            The bench is set up and the parts need building. Pick one and start.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={site.repo} variant="ink">
              Fork on GitHub
            </ButtonLink>
            <ButtonLink href="/resources/contributing" variant="outline" className="border-ink/40">
              How to contribute
            </ButtonLink>
          </div>
        </div>
        <Robot installed={everything} className="mx-auto -mb-3 w-full max-w-[460px]" />
      </div>
    </section>
  );
}
