import Link from "next/link";
import type { Fit } from "@/lib/engine";
import type { Scheme } from "@/lib/schemes";
import { Drawing } from "./art";

export function Label({ scheme, fit }: { scheme: Scheme; fit?: Fit }) {
  const doubts = fit?.rules.filter((r) => r.verdict === "check") ?? [];
  return (
    <Link href={`/schemes/${scheme.id}`} className={`label tone-${scheme.tone}`}>
      <span className="label-art"><Drawing art={scheme.art} /></span>
      <span className="label-text">
        <span className="label-name">{scheme.name}</span>
        <span className="label-benefit">{scheme.benefit}</span>
        <span className="label-per">{scheme.per}</span>
        {doubts.length > 0 && <span className="label-doubt">Check: {doubts[0].text}</span>}
      </span>
    </Link>
  );
}
