import Link from "next/link";
import { RepoIcon } from "@/components/illustrations/RepoIcon";
import { ButtonLink } from "@/components/ui/Button";
import { navigation, site } from "@/content/site";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { NavDropdown } from "./NavDropdown";

/** Sits on top of a dark page hero, so it has no background of its own. */
export function SiteHeader() {
  return (
    <header className="absolute inset-x-0 z-40 text-paper">
      <div className="wrap flex h-20 items-center justify-between md:grid md:grid-cols-[1fr_auto_1fr]">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {navigation.map((item) =>
            item.children ? (
              <NavDropdown key={item.href} item={item} />
            ) : (
              <Link key={item.href} href={item.href} className="flex h-10 items-center rounded-full px-4 font-semibold transition hover:bg-paper/12">
                {item.label}
              </Link>
            ),
          )}
        </nav>
        <div className="hidden justify-self-end md:block">
          <ButtonLink href={site.repo} size="sm">
            <RepoIcon className="size-4" />
            Fork on GitHub
          </ButtonLink>
        </div>
        <MobileMenu />
      </div>
    </header>
  );
}
