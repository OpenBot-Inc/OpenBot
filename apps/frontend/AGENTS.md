# Working on the frontend

Conventions for people and coding agents. The [README](README.md) covers setup and the folder layout.

- **Run `npm run check` before you finish.** It lints, type-checks and builds.
- **Text lives in `src/content`** when more than one component uses it. Text used in one place can stay in its component.
- **Colors come from the tokens in `globals.css`.** Use classes such as `bg-board` or `text-marigold`. Illustrations may use a few extra shades for shadows.
- **Build pages from `PageHero`, `Section` and `SectionHeading`.** They set the spacing, the container and the focus color for each background.
- **Components are server components by default.** Add `"use client"` only where there is state or an event handler.
- **Each bot feature is a `Part`.** Pages read the list from `parts.ts`, so never hard-code it. The robot's chest in `Robot.tsx` has room for five. To add a sixth, adjust `SLOT` there and the grid in `Workbench.tsx`.
- **Keep the site honest.** Don't add member counts, uptime or testimonials that aren't real. Mark anything that hasn't shipped as planned.
- **Keep it accessible.** Everything must work with a keyboard, and decorative SVGs need `aria-hidden`. Animations already stop for visitors who ask for reduced motion.
- **Artwork must be original** or have a license that allows its use here.
