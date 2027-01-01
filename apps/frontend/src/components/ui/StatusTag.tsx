import { cn } from "@/lib/cn";
import type { Progress } from "@/content/types";

const labels: Record<Progress, { text: string; dot: string }> = {
  "in-progress": { text: "In progress", dot: "bg-tomato" },
  "not-started": { text: "Not started", dot: "border-2 border-muted" },
  undecided: { text: "Undecided", dot: "bg-marigold" },
};

export function StatusTag({ progress, className }: { progress: Progress; className?: string }) {
  const { text, dot } = labels[progress];
  return (
    <span className={cn("inline-flex items-center gap-2 text-sm font-semibold whitespace-nowrap", className)}>
      <span aria-hidden="true" className={cn("size-2.5 rounded-full", dot)} />
      {text}
    </span>
  );
}
