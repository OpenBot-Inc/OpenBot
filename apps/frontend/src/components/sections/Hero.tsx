import { RepoIcon } from "@/components/illustrations/RepoIcon";
import { LampWall, ToolWall } from "@/components/illustrations/WorkshopWall";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/content/site";
import { Workbench } from "./Workbench";

export function Hero() {
  return (
    <section className="text-paper">
      <Workbench
        scenery={
          <>
            <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(60%_70%_at_50%_85%,rgb(255_214_120/.3),transparent_70%),linear-gradient(rgb(8_51_42/.85),transparent_55%)]" />
            <ToolWall className="drift absolute bottom-[176px] left-[max(-120px,calc(50%-730px))] hidden w-[340px] lg:block xl:w-[430px] [--drift:70px]" />
            <LampWall className="drift absolute right-[max(-120px,calc(50%-770px))] bottom-[150px] hidden w-[350px] lg:block xl:w-[450px] [--drift:40px]" />
          </>
        }
      >
        <div className="wrap relative pt-32 text-center md:pt-36">
          <h1 className="mx-auto max-w-4xl font-display text-[46px] leading-[.98] md:text-[84px]">{site.tagline}</h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed md:text-xl">
            Take out what you don&rsquo;t want. Add what&rsquo;s missing. Run it yourself.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <ButtonLink href={site.repo}>
              <RepoIcon className="size-5" />
              Fork on GitHub
            </ButtonLink>
            <ButtonLink href="/resources/parts" variant="ghost">
              See the parts
            </ButtonLink>
          </div>
        </div>
      </Workbench>
    </section>
  );
}
