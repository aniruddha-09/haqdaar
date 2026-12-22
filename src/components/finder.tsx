"use client";

import { useId, useRef, useState } from "react";
import Link from "next/link";
import { judge, nextQuestions } from "@/lib/engine";
import { AREAS, BPLS, CASTES, GENDERS, INCOMES, LEVELS, QUESTIONS, WORKS, sentenceFields, type Field, type Profile, type YesNo } from "@/lib/profile";
import { SCHEMES } from "@/lib/schemes";
import { clearAll, replaceAnswers, setAnswers, togglePaper, useSaved } from "@/lib/store";
import { Drawing } from "./art";
import { Label } from "./label";

const EXAMPLES: { name: string; profile: Profile }[] = [
  { name: "Sunita, 34, farmer", profile: { age: 34, gender: "woman", area: "village", work: "farmer", income: 2.5, caste: "obc", bpl: "yes", tax: "no", govjob: "no", land: "yes", pf: "no", daughter: "yes", lpg: "no", roof: "yes", baby: "no", disability: "no", startup: "no", elder: "yes" } },
  { name: "Imran, 28, street vendor", profile: { age: 28, gender: "man", area: "city", work: "vendor", income: 2.5, caste: "general", bpl: "no", tax: "no", pf: "no", pucca: "no", roof: "no", daughter: "no", startup: "no", elder: "no" } },
  { name: "Kavya, 19, college student", profile: { age: 19, gender: "woman", area: "city", work: "student", level: "college", income: 2.5, caste: "sc", bpl: "no", tax: "no", govjob: "no", pucca: "yes", lpg: "yes", roof: "no", baby: "no", daughter: "no", startup: "no", elder: "no" } },
];

function Blank({ label, value, options, onPick }: { label: string; value: string | undefined; options: [string, string][]; onPick: (v: string) => void }) {
  const shown = options.find(([v]) => v === value)?.[1];
  return (
    <span className={shown ? "blank filled" : "blank"}>
      <span aria-hidden="true">{shown ?? label}</span>
      <select aria-label={label} value={value ?? ""} onChange={(e) => onPick(e.target.value)}>
        <option value="" disabled>{label}</option>
        {options.map(([v, text]) => <option key={v} value={v}>{text}</option>)}
      </select>
    </span>
  );
}

function AgeBlank({ value }: { value: number | undefined }) {
  const [draft, setDraft] = useState<string | null>(null);
  const text = draft ?? (value === undefined ? "" : String(value));
  const change = (raw: string) => {
    const digits = raw.replace(/\D/g, "").slice(0, 3);
    setDraft(digits);
    const n = Number(digits);
    setAnswers({ age: digits && n >= 1 && n <= 120 ? n : undefined });
  };
  return (
    <input className={text ? "blank age filled" : "blank age"} aria-label="Your age in years" inputMode="numeric" placeholder="age" autoComplete="off"
      value={text} onChange={(e) => change(e.target.value)} onBlur={() => setDraft(null)} />
  );
}

const pairs = (o: Record<string, string>) => Object.entries(o);

export function Finder() {
  const { profile: p, papers } = useSaved();
  const [skipped, setSkipped] = useState<Field[]>([]);
  const results = useRef<HTMLElement>(null);
  const questionId = useId();

  const judged = SCHEMES.map((scheme) => ({ scheme, fit: judge(scheme.rules, p) }));
  const of = (status: string) => judged.filter((j) => j.fit.status === status);
  const yes = of("yes"), check = of("check"), ask = of("ask"), no = of("no");
  const missing = sentenceFields(p).filter((f) => p[f] === undefined);
  const started = Object.keys(p).length > 0;
  const told = missing.length === 0;
  const queue = nextQuestions(SCHEMES, p);
  const question = [...queue.filter((f) => !skipped.includes(f)), ...queue.filter((f) => skipped.includes(f))][0];

  const good = [...yes, ...check];
  const needed = new Map<string, number>();
  for (const { scheme } of good) for (const paper of scheme.papers) needed.set(paper, (needed.get(paper) ?? 0) + 1);
  const paperList = [...needed].sort((a, b) => b[1] - a[1]);

  const goToResults = () => results.current?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  const share = () => {
    const lines = good.map(({ scheme }) => `• ${scheme.name}: ${scheme.benefit} ${scheme.per}\n  ${scheme.apply.url}`);
    window.open(`https://wa.me/?text=${encodeURIComponent(`Government schemes to apply for:\n\n${lines.join("\n")}\n\nFound with ${location.origin}`)}`, "_blank", "noopener");
  };

  return (
    <>
      <section className="hero">
        <div className="rays" aria-hidden="true" />
        <div className="wrap hero-in">
          <h1>Find the government schemes you can claim</h1>
          <p className="sentence">
            I am <AgeBlank value={p.age} /> years old, a{" "}
            <Blank label="woman or man" value={p.gender} options={pairs(GENDERS)} onPick={(v) => setAnswers({ gender: v as Profile["gender"] })} />, living in a{" "}
            <Blank label="village or city" value={p.area} options={pairs(AREAS)} onPick={(v) => setAnswers({ area: v as Profile["area"] })} />. I am{" "}
            <Blank label="your work" value={p.work} options={pairs(WORKS)} onPick={(v) => setAnswers({ work: v as Profile["work"] })} />
            {p.work === "student" && <> in <Blank label="which class" value={p.level} options={pairs(LEVELS)} onPick={(v) => setAnswers({ level: v as Profile["level"] })} /></>}
            . My family earns{" "}
            <Blank label="how much" value={p.income?.toString()} options={INCOMES.map(([v, t]) => [String(v), t])} onPick={(v) => setAnswers({ income: Number(v) })} /> a year. We are in the{" "}
            <Blank label="which" value={p.caste} options={pairs(CASTES)} onPick={(v) => setAnswers({ caste: v as Profile["caste"] })} /> category and{" "}
            <Blank label="have or do not have" value={p.bpl} options={pairs(BPLS)} onPick={(v) => setAnswers({ bpl: v as YesNo })} /> a BPL card.
          </p>
          <div className="hero-foot">
            <button className="button" onClick={goToResults} disabled={!started}>
              {told ? "See my schemes" : started ? `${missing.length} more to fill in` : "Fill in the blanks"}
            </button>
            <p className="quiet">Your answers stay on this phone or computer. No sign-up.</p>
          </div>
          <div className="examples">
            <span>Or try an example:</span>
            {EXAMPLES.map((e) => <button key={e.name} onClick={() => { replaceAnswers(e.profile); goToResults(); }}>{e.name}</button>)}
          </div>
        </div>
      </section>

      <section className="tray" aria-label="Your progress">
        <div className="wrap tray-in">
          <p className="count" aria-live="polite">
            {started
              ? <><strong>{good.length}</strong> {good.length === 1 ? "scheme fits" : "schemes fit"}{ask.length > 0 && <>, <strong>{ask.length}</strong> still possible</>}</>
              : <><strong>{SCHEMES.length}</strong> schemes to check</>}
          </p>
          <ul className="minis" aria-hidden="true">
            {judged.map(({ scheme, fit }) => <li key={scheme.id} className={`mini tone-${scheme.tone} is-${started ? fit.status : "ask"}`}><Drawing art={scheme.art} /></li>)}
          </ul>
        </div>
      </section>

      <section className="wrap results" ref={results} aria-label="Your schemes">
        {!started && (
          <div className="how">
            <h2>How it works</h2>
            <ol>
              <li><strong>Fill in the sentence.</strong> Seven blanks, less than a minute.</li>
              <li><strong>Answer a few yes or no questions.</strong> Only the ones that matter for you.</li>
              <li><strong>Get your list.</strong> With the papers you need and where to apply.</li>
            </ol>
            <Link className="textlink" href="/schemes">Or look through all {SCHEMES.length} schemes</Link>
          </div>
        )}

        {told && question && (
          <div className="question" role="group" aria-labelledby={questionId}>
            <div>
              <h2 id={questionId}>{QUESTIONS[question]!.ask}</h2>
              {QUESTIONS[question]!.hint && <p>{QUESTIONS[question]!.hint}</p>}
              <p className="left">{queue.length === 1 ? "Last question" : `Up to ${queue.length} questions left`}</p>
            </div>
            <div className="choices">
              {(["yes", "no", "unsure"] as const).map((v) => (
                <button key={v} onClick={() => setAnswers({ [question]: v })}>{v === "yes" ? "Yes" : v === "no" ? "No" : "Not sure"}</button>
              ))}
              {queue.length > 1 && <button className="skip" onClick={() => setSkipped((s) => [...s.filter((f) => f !== question), question])}>Ask me later</button>}
            </div>
          </div>
        )}

        {started && !told && <p className="nudge">Fill in the rest of the sentence above to finish your list.</p>}

        {yes.length > 0 && (
          <>
            <h2 className="head">You seem to qualify for {yes.length === 1 ? "this one" : `these ${yes.length}`}</h2>
            <div className="labels">{yes.map(({ scheme, fit }) => <Label key={scheme.id} scheme={scheme} fit={fit} />)}</div>
          </>
        )}
        {check.length > 0 && (
          <>
            <h2 className="head">Worth checking</h2>
            <p className="sub">These could fit, but one detail needs confirming.</p>
            <div className="labels">{check.map(({ scheme, fit }) => <Label key={scheme.id} scheme={scheme} fit={fit} />)}</div>
          </>
        )}
        {told && good.length === 0 && ask.length === 0 && (
          <div className="nudge">
            <p><strong>None of these {SCHEMES.length} schemes fit your answers.</strong> Your state may still have schemes for you. Ask at a Common Service Centre, or search on <a href="https://www.myscheme.gov.in" target="_blank" rel="noreferrer">myscheme.gov.in</a>.</p>
          </div>
        )}

        {told && paperList.length > 0 && (
          <div className="papers">
            <div className="papers-head">
              <h2>Papers to keep ready</h2>
              <p>One list for all {good.length} of your schemes. Tick what you already have.</p>
              <div className="actions"><button onClick={share}>Send my list on WhatsApp</button><button onClick={() => window.print()}>Print</button></div>
            </div>
            <ul>
              {paperList.map(([paper, n]) => (
                <li key={paper}><label><input type="checkbox" checked={papers.includes(paper)} onChange={() => togglePaper(paper)} /><span>{paper}</span><small>{n === 1 ? "1 scheme" : `${n} schemes`}</small></label></li>
              ))}
            </ul>
          </div>
        )}

        {told && no.length > 0 && (
          <details className="ruled">
            <summary>Why not the other {no.length}?</summary>
            <ul>{no.map(({ scheme, fit }) => <li key={scheme.id}><Link href={`/schemes/${scheme.id}`}>{scheme.name}</Link><span>Needs: {fit.rules.filter((r) => r.verdict === "no").map((r) => r.text).join("; ")}</span></li>)}</ul>
          </details>
        )}

        {started && (
          <p className="fine">
            This is a guide, not a decision. Only the government office can confirm that you qualify.{" "}
            <button className="textlink" onClick={() => { clearAll(); setSkipped([]); window.scrollTo({ top: 0 }); }}>Clear my answers</button>
          </p>
        )}
      </section>
    </>
  );
}
