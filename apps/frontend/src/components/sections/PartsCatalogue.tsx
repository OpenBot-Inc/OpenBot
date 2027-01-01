"use client";

import { Search } from "lucide-react";
import { useState } from "react";
import { parts } from "@/content/parts";

/** Every planned feature with a text filter. */
export function PartsCatalogue() {
  const [query, setQuery] = useState("");
  const needle = query.trim().toLowerCase();
  const results = parts
    .map((part) => ({
      ...part,
      items: part.items.filter((item) => `${part.name} ${item.name} ${item.description}`.toLowerCase().includes(needle)),
    }))
    .filter((part) => part.items.length > 0);
  const count = results.reduce((sum, part) => sum + part.items.length, 0);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <label className="flex h-14 w-full max-w-md items-center gap-3 rounded-full border-2 border-ink/20 px-5 focus-within:border-ink">
          <Search aria-hidden="true" className="size-5 text-muted" />
          <span className="sr-only">Search the parts list</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search, for example polls"
            className="h-full min-w-0 flex-1 bg-transparent text-lg outline-none placeholder:text-muted"
          />
        </label>
        <p aria-live="polite" className="font-semibold text-muted">
          {count} {count === 1 ? "feature" : "features"}
        </p>
      </div>

      {results.length === 0 && (
        <p className="mt-16 max-w-md text-lg">
          Nothing on the list matches &ldquo;{query}&rdquo;. If the bot should have it, open an issue and suggest it.
        </p>
      )}

      <div className="mt-14 space-y-16">
        {results.map((part) => {
          const Icon = part.icon;
          return (
            <section key={part.id} id={part.id} className="grid gap-6 lg:grid-cols-[4fr_8fr]">
              <div>
                <span className="grid size-16 place-items-center rounded-2xl" style={{ background: part.color }}>
                  <Icon aria-hidden="true" className="size-8" strokeWidth={2.3} />
                </span>
                <h2 className="mt-4 font-display text-3xl">{part.name}</h2>
                <p className="mt-2 max-w-xs leading-relaxed text-muted">{part.summary}</p>
              </div>
              <ul>
                {part.items.map((item) => (
                  <li key={item.name} className="grid gap-x-6 border-t-2 border-ink/12 py-4 sm:grid-cols-[220px_1fr]">
                    <span className="text-lg font-bold">{item.name}</span>
                    <span className="text-lg text-muted">{item.description}</span>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
