import { describe, expect, it } from "vitest";
import { judge, nextQuestions } from "./engine";
import { QUESTIONS, sentenceFields, type Field, type Profile } from "./profile";
import { SCHEMES, schemeById } from "./schemes";

const status = (id: string, p: Profile) => judge(schemeById(id)!.rules, p).status;
const matches = (p: Profile) => SCHEMES.filter((s) => judge(s.rules, p).status === "yes").map((s) => s.id).sort();

const farmer: Profile = {
  age: 34, gender: "woman", area: "village", work: "farmer", income: 2.5, caste: "obc", bpl: "yes",
  tax: "no", govjob: "no", land: "yes", pucca: "no", roof: "no", lpg: "no", baby: "no", widow: "no",
  disability: "no", daughter: "yes", pf: "no", startup: "no", elder: "no",
};

describe("matching", () => {
  it("rules nothing out and confirms nothing before any answer", () => {
    for (const s of SCHEMES) expect(judge(s.rules, {}).status, s.id).toBe("ask");
  });

  it("finds the right schemes for a farming mother", () => {
    expect(matches(farmer)).toEqual(["atal-pension", "jeevan-jyoti", "pm-kisan", "shram-yogi", "sukanya", "suraksha-bima", "ujjwala"]);
  });

  it("removes PM-KISAN when the family pays tax, has a government job or has no land", () => {
    expect(status("pm-kisan", { ...farmer, tax: "yes" })).toBe("no");
    expect(status("pm-kisan", { ...farmer, govjob: "yes" })).toBe("no");
    expect(status("pm-kisan", { ...farmer, land: "no" })).toBe("no");
  });

  it.each([
    ["jeevan-jyoti", 18, 50], ["suraksha-bima", 18, 70], ["atal-pension", 18, 40], ["shram-yogi", 18, 40],
  ])("keeps the age limits of %s", (id, min, max) => {
    expect(status(id, { ...farmer, age: min })).toBe("yes");
    expect(status(id, { ...farmer, age: max })).toBe("yes");
    expect(status(id, { ...farmer, age: min - 1 })).toBe("no");
    expect(status(id, { ...farmer, age: max + 1 })).toBe("no");
  });

  it("starts the old age pension at 60 and the widow pension at 40", () => {
    expect(status("old-age-pension", { ...farmer, age: 59 })).toBe("no");
    expect(status("old-age-pension", { ...farmer, age: 60 })).toBe("yes");
    expect(status("widow-pension", { ...farmer, age: 39, widow: "yes" })).toBe("no");
    expect(status("widow-pension", { ...farmer, age: 40, widow: "yes" })).toBe("yes");
    expect(status("widow-pension", { ...farmer, age: 85, widow: "yes" })).toBe("yes");
  });

  it("gives health cover at 70, for the person or for an elder at home, at any income", () => {
    expect(status("vay-vandana", { age: 70, income: 99 })).toBe("yes");
    expect(status("vay-vandana", { age: 30, elder: "yes", income: 99 })).toBe("yes");
    expect(status("vay-vandana", { age: 69, elder: "no" })).toBe("no");
  });

  it("applies each income limit", () => {
    const student: Profile = { ...farmer, work: "student", level: "college", age: 19, caste: "sc" };
    expect(status("sc-scholarship", { ...student, income: 2.5 })).toBe("yes");
    expect(status("sc-scholarship", { ...student, income: 3 })).toBe("no");
    expect(status("vidyalaxmi", { ...student, income: 8 })).toBe("yes");
    expect(status("vidyalaxmi", { ...student, income: 9 })).toBe("no");
    const child: Profile = { ...student, level: "class8", age: 13 };
    expect(status("merit-scholarship", { ...child, income: 3.5 })).toBe("yes");
    expect(status("merit-scholarship", { ...child, income: 8 })).toBe("no");
    const city: Profile = { ...farmer, area: "city" };
    expect(status("awas-urban", { ...city, income: 9 })).toBe("yes");
    expect(status("awas-urban", { ...city, income: 99 })).toBe("no");
    expect(status("awas-urban", farmer)).toBe("no");
  });

  it("accepts any one of the maternity benefit's income or category proofs", () => {
    const mother: Profile = { ...farmer, baby: "yes", bpl: "no", caste: "general" };
    expect(status("matru-vandana", { ...mother, income: 8 })).toBe("yes");
    expect(status("matru-vandana", { ...mother, income: 9 })).toBe("no");
    expect(status("matru-vandana", { ...mother, income: 9, caste: "sc" })).toBe("yes");
    expect(status("matru-vandana", { ...mother, govjob: "yes" })).toBe("check");
  });

  it("turns 'not sure' into something to check, never a yes", () => {
    expect(status("old-age-pension", { ...farmer, age: 65, bpl: "unsure" })).toBe("check");
    expect(status("ujjwala", { ...farmer, bpl: "no" })).toBe("check");
    expect(status("ujjwala", { ...farmer, bpl: "no", income: 8 })).toBe("no");
  });
});

describe("questions", () => {
  it("only asks what still matters", () => {
    const man: Profile = { age: 30, gender: "man", area: "city", work: "salaried", income: 99, caste: "general", bpl: "no" };
    const asked = nextQuestions(SCHEMES, man);
    for (const f of ["baby", "widow", "lpg", "land", "pucca", "disability", "pf"] as Field[]) expect(asked).not.toContain(f);
    expect(asked).toContain("tax");
  });

  it("always reaches a final answer for every scheme, whoever is asking", () => {
    let seed = 7;
    const pick = <T,>(list: readonly T[]) => list[(seed = (seed * 48271) % 2147483647) % list.length];
    for (let i = 0; i < 3000; i++) {
      const p: Profile = {
        age: pick([6, 13, 17, 18, 25, 40, 41, 55, 60, 71, 90]), gender: pick(["woman", "man", "other"]), area: pick(["village", "city"]),
        work: pick(["farmer", "vendor", "artisan", "worker", "salaried", "business", "student", "home"]),
        income: pick([1, 2.5, 3, 3.5, 8, 9, 99]), caste: pick(["general", "obc", "sc", "st"]), bpl: pick(["yes", "no", "unsure"]),
      };
      if (p.work === "student") p.level = pick(["class8", "class9", "class11", "college", "otherclass"]);
      for (let q = nextQuestions(SCHEMES, p), n = 0; q.length; q = nextQuestions(SCHEMES, p)) {
        Object.assign(p, { [q[0]]: pick(["yes", "no", "unsure"]) });
        expect(++n).toBeLessThan(20);
      }
      for (const s of SCHEMES) expect(judge(s.rules, p).status).not.toBe("ask");
    }
  });
});

describe("scheme data", () => {
  it("is complete, unique and links to official https pages", () => {
    expect(new Set(SCHEMES.map((s) => s.id)).size).toBe(SCHEMES.length);
    for (const s of SCHEMES) {
      expect(s.papers.length, s.id).toBeGreaterThan(0);
      expect(s.steps.length, s.id).toBeGreaterThan(1);
      expect(s.apply.url).toMatch(/^https:\/\//);
      expect(new URL(s.source).hostname, s.id).toMatch(/\.(gov|nic)\.in$/);
    }
  });

  it("can ask for every answer its rules use", () => {
    const askable = new Set<Field>([...sentenceFields({ work: "student" }), ...(Object.keys(QUESTIONS) as Field[])]);
    for (const s of SCHEMES) for (const r of s.rules) for (const f of r.fields) expect(askable.has(f), `${s.id} ${f}`).toBe(true);
  });
});
