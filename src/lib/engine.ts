import { QUESTIONS, type Field, type Profile, type YesNo } from "./profile";

/** yes: rule met. no: rules you out. check: cannot be sure. ask: not answered yet. */
export type Verdict = "yes" | "no" | "check" | "ask";

export type Rule = {
  /** The rule in plain words, shown with a tick, cross or question mark. */
  text: string;
  /** Answers this rule reads. */
  fields: Field[];
  test: (p: Profile) => Verdict;
};

export type Fit = {
  status: Verdict;
  rules: { text: string; verdict: Verdict }[];
};

const when = (ok: boolean): Verdict => (ok ? "yes" : "no");

export function age(min: number, max: number | null, text: string): Rule {
  return {
    text,
    fields: ["age"],
    test: (p) => (p.age === undefined ? "ask" : when(p.age >= min && (max === null || p.age <= max))),
  };
}

export function oneOf<F extends "gender" | "area" | "work" | "level" | "caste">(
  field: F,
  allowed: NonNullable<Profile[F]>[],
  text: string,
): Rule {
  return {
    text,
    fields: [field],
    test: (p) => {
      const value = p[field];
      return value === undefined ? "ask" : when((allowed as unknown[]).includes(value));
    },
  };
}

export function incomeUpTo(lakh: number, text: string): Rule {
  return {
    text,
    fields: ["income"],
    test: (p) => (p.income === undefined ? "ask" : when(p.income <= lakh)),
  };
}

type YesNoField = { [F in Field]-?: NonNullable<Profile[F]> extends YesNo ? F : never }[Field];

/** A yes or no answer that must equal `want`. "Not sure" becomes something to check. */
export function answer(field: YesNoField, want: "yes" | "no", text: string): Rule {
  return {
    text,
    fields: [field],
    test: (p) => {
      const value = p[field];
      if (value === undefined) return "ask";
      if (value === "unsure") return "check";
      return when(value === want);
    },
  };
}

export function judge(rules: Rule[], p: Profile): Fit {
  const checked = rules.map((rule) => ({ text: rule.text, verdict: rule.test(p) }));
  const has = (v: Verdict) => checked.some((c) => c.verdict === v);
  const status = has("no") ? "no" : has("ask") ? "ask" : has("check") ? "check" : "yes";
  return { status, rules: checked };
}

/**
 * The follow-up questions still worth asking: only those that an undecided
 * scheme depends on, with the ones that settle the most schemes first.
 */
export function nextQuestions(schemes: { rules: Rule[] }[], p: Profile): Field[] {
  const votes = new Map<Field, number>();
  for (const scheme of schemes) {
    if (judge(scheme.rules, p).status !== "ask") continue;
    for (const rule of scheme.rules) {
      if (rule.test(p) !== "ask") continue;
      for (const field of rule.fields) {
        if (p[field] === undefined && QUESTIONS[field]) votes.set(field, (votes.get(field) ?? 0) + 1);
      }
    }
  }
  return [...votes].sort((a, b) => b[1] - a[1]).map(([field]) => field);
}
