import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { announcement } from "@/content/site";

export function AnnouncementBar() {
  return (
    <div className="on-paper bg-marigold text-ink">
      <p className="wrap flex flex-wrap items-center justify-center gap-x-3 py-2.5 text-center text-[15px] text-balance font-medium">
        {announcement.text}
        <Link href={announcement.action.href} className="inline-flex items-center gap-1 font-bold underline-offset-4 hover:underline">
          {announcement.action.label}
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </p>
    </div>
  );
}
