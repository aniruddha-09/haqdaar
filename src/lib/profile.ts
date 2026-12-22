/** Everything we ask. A missing field means "not answered yet". */
export type YesNo = "yes" | "no" | "unsure";

export type Profile = {
  age?: number;
  gender?: "woman" | "man" | "other";
  area?: "village" | "city";
  work?: "farmer" | "vendor" | "artisan" | "worker" | "salaried" | "business" | "student" | "home";
  level?: "class8" | "class9" | "class11" | "college" | "otherclass";
  /** Upper end of the family's yearly income, in lakh rupees. 99 means above 9 lakh. */
  income?: number;
  caste?: "general" | "obc" | "sc" | "st";
  bpl?: YesNo;
  tax?: YesNo;
  govjob?: YesNo;
  land?: YesNo;
  pucca?: YesNo;
  roof?: YesNo;
  lpg?: YesNo;
  baby?: YesNo;
  widow?: YesNo;
  disability?: YesNo;
  daughter?: YesNo;
  pf?: YesNo;
  startup?: YesNo;
  elder?: YesNo;
};

export type Field = keyof Profile;

export const GENDERS = { woman: "woman", man: "man", other: "transgender person" } as const;
export const AREAS = { village: "village", city: "town or city" } as const;
export const WORKS = {
  farmer: "a farmer",
  vendor: "a street vendor",
  artisan: "a craftsperson or artisan",
  worker: "a daily-wage, domestic or gig worker",
  salaried: "in a salaried job",
  business: "running a small business",
  student: "a student",
  home: "at home, retired or not working",
} as const;
export const LEVELS = {
  class8: "class 8",
  class9: "class 9 or 10",
  class11: "class 11 or 12",
  college: "college",
  otherclass: "class 7 or below",
} as const;
export const INCOMES: [number, string][] = [
  [1, "up to ₹1 lakh"],
  [2.5, "₹1 to 2.5 lakh"],
  [3, "₹2.5 to 3 lakh"],
  [3.5, "₹3 to 3.5 lakh"],
  [8, "₹3.5 to 8 lakh"],
  [9, "₹8 to 9 lakh"],
  [99, "more than ₹9 lakh"],
];
export const CASTES = { general: "General", obc: "OBC", sc: "SC", st: "ST" } as const;
export const BPLS = { yes: "have", no: "do not have", unsure: "are not sure if we have" } as const;

/** The fields in the main sentence, in reading order. */
export function sentenceFields(p: Profile): Field[] {
  return ["age", "gender", "area", "work", ...(p.work === "student" ? (["level"] as Field[]) : []), "income", "caste", "bpl"];
}

/** Follow-up questions, asked only when a scheme still depends on the answer. */
export const QUESTIONS: Partial<Record<Field, { ask: string; hint?: string }>> = {
  tax: { ask: "Does anyone in your family pay income tax?", hint: "Family means you, your husband or wife, and children under 18." },
  govjob: { ask: "Do you, or your husband or wife, have a government job?" },
  land: { ask: "Is there farmland in your name?", hint: "It should be in the land records under your name." },
  pucca: { ask: "Does your family own a pucca house anywhere in India?", hint: "A house with solid walls and roof, such as brick or concrete." },
  roof: { ask: "Do you own a house with its own roof and an electricity connection?" },
  lpg: { ask: "Is there already an LPG gas connection at home?" },
  baby: { ask: "Are you pregnant, or did you have a baby in the last 9 months?" },
  widow: { ask: "Are you a widow?" },
  disability: { ask: "Do you have a disability certificate for 80% or more?" },
  daughter: { ask: "Do you have a daughter under 10?" },
  pf: { ask: "Do you have PF, ESI or NPS through your work?" },
  startup: { ask: "Do you want to start a new business?" },
  elder: { ask: "Is anyone in your family 70 or older?" },
};
