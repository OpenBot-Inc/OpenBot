import type { ReactNode } from "react";

type PageHeroProps = { title: string; intro: string; children?: ReactNode };

/** Pegboard header for every page except the landing page. */
export function PageHero({ title, intro, children }: PageHeroProps) {
  return (
    <div className="pegboard text-paper">
      <div className="bg-linear-to-b from-board-deep/70 to-transparent">
        <div className="wrap pt-36 pb-16 md:pt-44 md:pb-20">
          <h1 className="max-w-4xl font-display text-5xl leading-none md:text-[80px]">{title}</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed md:text-xl">{intro}</p>
          {children}
        </div>
      </div>
      <BenchEdge />
    </div>
  );
}

/** The front edge of the workbench. Separates the wall from what comes below. */
export function BenchEdge() {
  return (
    <div aria-hidden="true">
      <div className="h-3.5 bg-wood" />
      <div className="h-2.5 bg-wood-dark" />
    </div>
  );
}
