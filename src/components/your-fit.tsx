"use client";

import Link from "next/link";
import { judge, type Verdict } from "@/lib/engine";
import { schemeById } from "@/lib/schemes";
import { togglePaper, useSaved } from "@/lib/store";

const MARK: Record<Verdict, [string, string]> = { yes: ["✓", "Met"], no: ["✕", "Not met"], check: ["?", "Check this"], ask: ["·", "Not answered"] };
const SAYS: Record<Verdict, string> = {
  yes: "Your answers fit this scheme",
  no: "Your answers do not fit this scheme",
  check: "This could fit. One detail needs checking",
  ask: "Answer a few more questions to know",
};

export function YourFit({ id }: { id: string }) {
  const { profile } = useSaved();
  const started = Object.keys(profile).length > 0;
  const fit = judge(schemeById(id)!.rules, profile);
  return (
    <div className={`fit is-${started ? fit.status : "ask"}`}>
      <h2>{started ? SAYS[fit.status] : "Who can get it"}</h2>
      <ul>
        {fit.rules.map((r) => <li key={r.text} className={`v-${started ? r.verdict : "ask"}`}><span aria-hidden="true">{MARK[started ? r.verdict : "ask"][0]}</span>{r.text}{started && <span className="sr"> ({MARK[r.verdict][1]})</span>}</li>)}
      </ul>
      {(!started || fit.status === "ask") && <Link className="button" href="/">{started ? "Finish my answers" : "Check if I qualify"}</Link>}
    </div>
  );
}

export function PaperList({ papers }: { papers: string[] }) {
  const saved = useSaved().papers;
  return (
    <ul className="ticks">
      {papers.map((paper) => <li key={paper}><label><input type="checkbox" checked={saved.includes(paper)} onChange={() => togglePaper(paper)} /><span>{paper}</span></label></li>)}
    </ul>
  );
}
