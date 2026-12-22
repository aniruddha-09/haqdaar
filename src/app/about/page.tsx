import type { Metadata } from "next";
import Link from "next/link";
import { CHECKED_ON, SCHEMES } from "@/lib/schemes";

export const metadata: Metadata = { title: "About" };

export default function About() {
  return (
    <div className="wrap page prose">
      <h1>About Haqdaar</h1>
      <p>Many people miss money, insurance and pensions they have a right to, because the rules are spread over dozens of websites. Haqdaar turns those rules into one sentence and a few questions.</p>
      <h2>How it decides</h2>
      <p>Each scheme has a fixed list of rules, such as an age range or an income limit. Your answers are checked against those rules one by one, and every result shows which rules you meet. There is no guessing: if you are not sure about something, the scheme is marked to check, never as a match.</p>
      <h2>What it covers</h2>
      <p>{SCHEMES.length} central government schemes, looked up in {CHECKED_ON}. State schemes are not included yet, so your state may offer more. The government&apos;s own search at <a href="https://www.myscheme.gov.in" target="_blank" rel="noreferrer">myscheme.gov.in</a> lists many of them.</p>
      <h2>Your privacy</h2>
      <p>Your answers are saved only in your own browser and are never sent to us. You can clear them at any time. On a shared phone, clear them when you finish.</p>
      <h2>Stay safe</h2>
      <p>Haqdaar never asks for your Aadhaar number, bank details or an OTP. Do not give an OTP to anyone who offers to get you a scheme.</p>
      <Link className="button" href="/">Find my schemes</Link>
    </div>
  );
}
