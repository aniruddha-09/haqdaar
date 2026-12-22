"use client";

import { useState } from "react";
import { SCHEMES, TOPICS, type Topic } from "@/lib/schemes";
import { Label } from "./label";

export function Browse() {
  const [topic, setTopic] = useState<Topic | null>(null);
  const [text, setText] = useState("");
  const q = text.trim().toLowerCase();
  const list = SCHEMES.filter((s) => (!topic || s.topic === topic) && (!q || `${s.name} ${s.official} ${s.about} ${s.topic}`.toLowerCase().includes(q)));
  return (
    <>
      <div className="filters">
        <input type="search" aria-label="Search schemes" placeholder="Search, for example pension" value={text} onChange={(e) => setText(e.target.value)} />
        <div role="group" aria-label="Topic">
          <button aria-pressed={topic === null} onClick={() => setTopic(null)}>All</button>
          {TOPICS.map((t) => <button key={t} aria-pressed={topic === t} onClick={() => setTopic(t)}>{t}</button>)}
        </div>
      </div>
      <p className="sr" aria-live="polite">{list.length} schemes</p>
      {list.length ? <div className="labels">{list.map((s) => <Label key={s.id} scheme={s} />)}</div>
        : <p className="nudge">No scheme matches that. <button className="textlink" onClick={() => { setText(""); setTopic(null); }}>Show all schemes</button></p>}
    </>
  );
}
