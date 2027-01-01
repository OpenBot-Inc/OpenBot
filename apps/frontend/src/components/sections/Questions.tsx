import { Disclosure } from "@/components/ui/Disclosure";
import { questions } from "@/content/project";

/** The list of questions. Pass a limit to show only the first few. */
export function Questions({ limit }: { limit?: number }) {
  return (
    <div>
      {questions.slice(0, limit).map((item) => (
        <Disclosure key={item.q} question={item.q} answer={item.a} />
      ))}
    </div>
  );
}
