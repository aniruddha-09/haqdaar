import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Drawing } from "@/components/art";
import { PaperList, YourFit } from "@/components/your-fit";
import { CHECKED_ON, SCHEMES, schemeById } from "@/lib/schemes";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => SCHEMES.map(({ id }) => ({ id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const scheme = schemeById((await params).id);
  return scheme ? { title: scheme.name, description: scheme.about } : {};
}

export default async function SchemePage({ params }: Props) {
  const scheme = schemeById((await params).id);
  if (!scheme) notFound();
  return (
    <>
      <section className={`banner tone-${scheme.tone}`}>
        <div className="wrap banner-in">
          <div>
            <h1>{scheme.name}</h1>
            <p className="official">{scheme.official}</p>
            <p className="big">{scheme.benefit}</p>
            <p className="big-per">{scheme.per}</p>
          </div>
          <Drawing art={scheme.art} />
        </div>
      </section>
      <div className="wrap detail">
        <div className="main-col">
          <p className="lead">{scheme.about}</p>
          {scheme.timing && <p className="timing">{scheme.timing}</p>}
          <h2>How to apply</h2>
          <ol className="steps">{scheme.steps.map((s) => <li key={s}>{s}</li>)}</ol>
          <a className="button" href={scheme.apply.url} target="_blank" rel="noreferrer">Apply at {scheme.apply.label}</a>
          <h2>Papers you need</h2>
          <PaperList papers={scheme.papers} />
          <h2>Also make sure</h2>
          <ul className="also">{scheme.also.map((a) => <li key={a}>{a}</li>)}</ul>
          <p className="fine">Rules looked up in {CHECKED_ON}. They can change, so read the <a href={scheme.source} target="_blank" rel="noreferrer">government source</a> before you apply.</p>
          <Link className="textlink" href="/">Back to my schemes</Link>
        </div>
        <aside><YourFit id={scheme.id} /></aside>
      </div>
    </>
  );
}
