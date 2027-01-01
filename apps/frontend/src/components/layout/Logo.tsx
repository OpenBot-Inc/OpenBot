import Link from "next/link";
import { LogoMark } from "@/components/illustrations/LogoMark";
import { site } from "@/content/site";

export function Logo() {
  return (
    <Link href="/" className="inline-flex items-center gap-2.5 rounded-lg font-display text-[26px] leading-none">
      <LogoMark className="size-9" />
      {site.name}
    </Link>
  );
}
