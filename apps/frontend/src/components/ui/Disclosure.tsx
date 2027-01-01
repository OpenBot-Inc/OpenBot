import { Plus } from "lucide-react";

/** A question that opens to show its answer. Works without JavaScript. */
export function Disclosure({ question, answer }: { question: string; answer: string }) {
  return (
    <details className="group border-t-2 border-ink/12 last:border-b-2">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg font-semibold md:text-xl [&::-webkit-details-marker]:hidden">
        {question}
        <Plus aria-hidden="true" className="size-6 shrink-0 transition-transform group-open:rotate-45" />
      </summary>
      <p className="max-w-2xl pb-7 text-lg leading-relaxed text-muted">{answer}</p>
    </details>
  );
}
