# Haqdaar

**Live site: https://haqdaar-zeta.vercel.app**

Find the Indian government schemes you can claim. Fill in one sentence about yourself, answer a few yes or no questions, and get a list with the papers you need and where to apply.

![The home page with the fill-in sentence](docs/home.png)

![A list of matching schemes for a farmer](docs/results.png)

## What it does

- **One sentence instead of a long form.** Seven blanks, and the 20 schemes narrow down as you fill them in.
- **Only the questions that matter.** Follow-up questions are picked from the schemes that are still undecided, so a salaried man is never asked about widow pensions.
- **Shows its reasons.** Every scheme lists each rule and whether you meet it.
- **"Not sure" is allowed.** It marks a scheme as worth checking, never as a match.
- **One list of papers** for all your schemes, which you can tick off, print or send on WhatsApp.
- **Private.** Answers stay in the browser. There is no server, account or tracking.

## How the matching works

Each scheme in `src/lib/schemes.ts` is data: a benefit, a list of rules, papers, steps and a government source. `src/lib/engine.ts` checks the rules against the answers. Each rule returns `yes`, `no`, `check` or `ask`, and one `no` rules a scheme out. No AI model decides who qualifies, so the same answers always give the same result.

The tests cover the age and income limits of the schemes, and run 3,000 made-up people through the questions to confirm that everyone gets a final answer.

## Run it

```bash
npm install
npm run dev
```

```bash
npm test
npm run lint
npm run typecheck
npm run build
```

## Limits

- It covers 20 central government schemes. State schemes are not included yet.
- The rules were looked up in December 2026 and can change. Each scheme page links to a government source.
- It is a guide. Only the government office can confirm that someone qualifies.

Built with Next.js, React and TypeScript.
