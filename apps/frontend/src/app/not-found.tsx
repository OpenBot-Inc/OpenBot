import { PageHero } from "@/components/layout/PageHero";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <PageHero title="That part is missing" intro="There's no page at this address. It may have moved, or the link may have a typo.">
      <ButtonLink href="/" className="mt-8">
        Back to the start
      </ButtonLink>
    </PageHero>
  );
}
