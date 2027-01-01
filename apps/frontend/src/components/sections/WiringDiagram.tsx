import { ArrowDown, ArrowRight } from "lucide-react";
import { Fragment } from "react";
import { apps } from "@/content/project";

/** The three apps and how they connect. Used on the landing and architecture pages. */
export function WiringDiagram() {
  return (
    <div>
      <div className="grid items-stretch lg:grid-cols-[1fr_auto_1fr_auto_1fr]">
        {apps.map((app, index) => (
          <Fragment key={app.id}>
            {index > 0 && <Wire undecided={index === 2} />}
            <div className="rounded-3xl bg-board-light/55 p-7">
              <h3 className="font-display text-3xl">{app.name}</h3>
              <p className="mt-1 font-semibold text-marigold">{app.stack}</p>
              <p className="mt-5 leading-relaxed">{app.job}</p>
              <p className="mt-5 font-mono text-[13px] opacity-75">{app.path}</p>
            </div>
          </Fragment>
        ))}
      </div>
      <p className="mt-6 max-w-xl text-[15px] leading-relaxed opacity-80">
        The dashed line is still an open question: the bot may get its settings from the backend, or straight from the database.
      </p>
    </div>
  );
}

function Wire({ undecided }: { undecided: boolean }) {
  const line = undecided ? "border-dashed border-marigold" : "border-solid border-mint";
  const color = undecided ? "text-marigold" : "text-mint";
  return (
    <div aria-hidden="true" className={`flex flex-col items-center justify-center lg:flex-row ${color}`}>
      <span className={`h-7 border-l-4 lg:h-0 lg:w-8 lg:border-t-4 lg:border-l-0 ${line}`} />
      <ArrowDown className="-mt-2 size-6 lg:hidden" strokeWidth={3.5} />
      <ArrowRight className="-ml-2 hidden size-6 lg:block" strokeWidth={3.5} />
    </div>
  );
}
