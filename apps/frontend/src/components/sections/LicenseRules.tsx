import { Check, X } from "lucide-react";
import { licenseRules } from "@/content/project";

/** What the license allows and forbids, in plain words. */
export function LicenseRules() {
  return (
    <div className="grid gap-5 lg:grid-cols-[3fr_2fr]">
      <div className="rounded-3xl bg-mint p-7 md:p-10">
        <h3 className="font-display text-3xl">Go ahead</h3>
        <RuleList rules={licenseRules.allowed} icon={Check} />
        <h4 className="mt-8 border-t-2 border-ink/20 pt-6 text-lg font-bold">In return</h4>
        <ul className="mt-2 space-y-1.5 text-lg">
          {licenseRules.conditions.map((rule) => (
            <li key={rule}>{rule}</li>
          ))}
        </ul>
      </div>
      <div className="rounded-3xl bg-ink p-7 text-paper md:p-10">
        <h3 className="font-display text-3xl">Please don&rsquo;t</h3>
        <RuleList rules={licenseRules.forbidden} icon={X} />
      </div>
    </div>
  );
}

function RuleList({ rules, icon: Icon }: { rules: string[]; icon: typeof Check }) {
  return (
    <ul className="mt-6 space-y-3.5 text-lg leading-snug">
      {rules.map((rule) => (
        <li key={rule} className="flex gap-3">
          <Icon aria-hidden="true" className="mt-0.5 size-5 shrink-0" strokeWidth={3} />
          {rule}
        </li>
      ))}
    </ul>
  );
}
