import type { Art } from "@/lib/schemes";

/** Flat matchbox-label drawings. `a` is the main colour, `b` the ink, `c` the paper. */
const DRAWINGS: Record<Art, React.ReactNode> = {
  wheat: (<>
    <path className="b-line" d="M60 108V40M40 108V56M80 108V56" />
    {[[60, 30], [40, 46], [80, 46]].map(([x, y]) => (
      <g key={x} className="a">
        <path d={`M${x} ${y - 14}q8 9 0 18q-8-9 0-18z`} />
        {[0, 14, 28].map((d) => (<g key={d}><path d={`M${x} ${y + 16 + d}q1-13 13-14q-1 13-13 14z`} /><path d={`M${x} ${y + 16 + d}q-1-13-13-14q1 13 13 14z`} /></g>))}
      </g>
    ))}
  </>),
  umbrella: (<>
    <path className="b-line" d="M60 26V94q0 12 11 12t11-12" />
    <path className="a" d="M14 66a46 42 0 0 1 92 0q-11-11-23 0q-12-11-23 0q-11-11-23 0q-12-11-23 0z" />
    <path className="c" d="M37 66q-1-26 23-42q24 16 23 42q-12-11-23 0q-11-11-23 0z" />
  </>),
  shield: (<>
    <path className="a" d="M60 16l40 14v28q0 32-40 48q-40-16-40-48V30z" />
    <path className="c" d="M60 30l27 10v18q0 22-27 33q-27-11-27-33V40z" />
    <path className="b-line" d="M46 60l11 12 19-24" />
  </>),
  sunrise: (<>
    {[-72, -48, -24, 0, 24, 48, 72].map((r) => <path key={r} className="a" d="M56 14h8l-2 26h-4z" transform={`rotate(${r} 60 82)`} />)}
    <path className="a" d="M30 82a30 30 0 0 1 60 0z" />
    <path className="b" d="M10 82h100v8H10zM22 96h76v7H22z" />
  </>),
  coins: (<>
    {[0, 1, 2, 3].map((i) => <rect key={i} className={i % 2 ? "c" : "a"} x="16" y={90 - i * 14} width="40" height="14" rx="3" />)}
    {[0, 1, 2, 3, 4].map((i) => <rect key={i} className={i % 2 ? "a" : "c"} x="64" y={90 - i * 14} width="40" height="14" rx="3" />)}
    <path className="b" d="M10 104h100v6H10z" /><circle className="a" cx="36" cy="28" r="15" /><path className="b-thin" d="M30 22h12M30 28h12M32 22q9 3 0 6l7 8" />
  </>),
  cart: (<>
    <path className="a" d="M14 26h92l-8 22H22z" /><path className="c" d="M37 26h15v22H40zM68 26h15l-3 22H68z" />
    <path className="b" d="M24 48h5v26h-5zM91 48h5v26h-5z" /><path className="a" d="M16 70h88v18H16z" />
    <circle className="c" cx="42" cy="63" r="7" /><circle className="c" cx="57" cy="63" r="7" /><circle className="c" cx="72" cy="63" r="7" />
    <circle className="b" cx="38" cy="96" r="12" /><circle className="b" cx="82" cy="96" r="12" /><circle className="c" cx="38" cy="96" r="4" /><circle className="c" cx="82" cy="96" r="4" />
  </>),
  hammer: (<>
    <g transform="rotate(38 60 60)"><path className="b" d="M54 40h12v70H54z" /><path className="a" d="M30 18h46q16 3 22 20q-12-4-22 4H30z" /><path className="c" d="M22 14h16v32H22z" /></g>
    <path className="c" d="M84 82h20v7h-6v22h-8V89h-6z" />
  </>),
  shop: (<>
    <path className="c" d="M22 48h76v56H22z" /><path className="a" d="M18 20h84l8 28H10z" /><path className="c" d="M39 20h14l-3 28H31zM67 20h14l8 28H70z" />
    <path className="b" d="M32 62h22v42H32z" /><path className="a" d="M64 62h24v22H64z" /><path className="b" d="M12 104h96v6H12z" />
  </>),
  heart: (<>
    <path className="a" d="M60 104Q14 74 14 46q0-24 22-24q16 0 24 16q8-16 24-16q22 0 22 24q0 28-46 58z" />
    <path className="c" d="M52 42h16v14h14v14H68v14H52V70H38V56h14z" />
  </>),
  cradle: (<>
    <path className="b-line" d="M60 14V34M60 34L24 62M60 34L96 62" /><path className="a" d="M18 60h84q-3 34-42 34T18 60z" />
    <circle className="c" cx="42" cy="55" r="12" /><path className="c" d="M54 60q18-16 38 0z" /><path className="b" d="M28 100h64v7H28z" />
  </>),
  flame: (<>
    <path className="a" d="M62 12q28 24 28 50a30 30 0 0 1-60 2q0-16 12-28q2 10 8 12q-4-20 12-36z" /><path className="c" d="M61 48q14 12 14 24a15 15 0 0 1-30 0q0-10 8-16q1 6 4 6q-2-8 4-14z" />
    <path className="b" d="M22 98h76v8H22zM32 90h8v8h-8zM80 90h8v8h-8z" />
  </>),
  house: (<>
    <path className="c" d="M26 54h68v50H26z" /><path className="a" d="M60 14l50 42H10z" /><path className="b" d="M51 72h18v32H51z" />
    <path className="a" d="M34 66h11v12H34zM75 66h11v12H75z" /><path className="b" d="M14 104h92v6H14z" />
  </>),
  solar: (<>
    <circle className="a" cx="86" cy="30" r="14" />{[0, 45, 90, 135, 180, 225, 270, 315].map((r) => <path key={r} className="a" d="M84.5 6h3v7h-3z" transform={`rotate(${r} 86 30)`} />)}
    <path className="b" d="M26 50h60l18 44H8z" /><path className="c" d="M30 55h16l-2 14H25zM51 55h12l1 14H49zM68 55h15l6 14H69zM23 74h20l-2 15H17zM48 74h16l1 15H46zM69 74h22l6 15H70z" /><path className="b" d="M52 94h10v14H52z" />
  </>),
  piggy: (<>
    <path className="a" d="M24 62q2-28 38-28q12 0 20 6l12-8v16q6 6 8 13h8v18h-10q-5 8-12 11v14H74v-9H48v9H34V88q-11-9-10-26z" />
    <circle className="b" cx="86" cy="56" r="3.500" /><path className="c" d="M46 42h24v5H46z" /><circle className="c" cx="58" cy="20" r="11" /><path className="b-thin" d="M22 60q-10 0-10-9" />
  </>),
  cane: (<>
    <circle className="c" cx="50" cy="26" r="12" /><path className="a" d="M34 44q16-9 30 2l6 30-8 32H48l2-24-6 24H30l4-34z" />
    <path className="b-line" d="M64 54l18 12M84 108V62q0-9 9-9" />
  </>),
  hands: (<>
    <circle className="c" cx="60" cy="36" r="13" /><path className="a" d="M60 14q24 0 25 28q14 26 14 62H21q0-36 14-62q1-28 25-28zM60 23a13 14 0 0 0 0 27a13 14 0 0 0 0-27z" fillRule="evenodd" />
    <path className="b" d="M46 74h28v8H46z" /><path className="b-thin" d="M32 104q2-26 14-40M88 104q-2-26-14-40" />
  </>),
  chair: (<>
    <circle className="c" cx="48" cy="22" r="11" /><path className="a" d="M38 38h18l3 20h22v12H46z" /><path className="b-line" d="M36 56a28 28 0 1 0 38 34M80 64l10 34h12" />
  </>),
  star: (<>
    <path className="a" d="M44 78l-14 32 16-5 9 9 9-28zM76 78l14 32-16-5-9 9-9-28z" /><circle className="b" cx="60" cy="52" r="38" /><path className="c" d="M60 24l8 18 20 2-15 13 5 20-18-11-18 11 5-20-15-13 20-2z" />
  </>),
  book: (<>
    <path className="a" d="M12 28q26-8 48 6q22-14 48-6v66q-26-8-48 6q-22-14-48-6z" /><path className="c" d="M20 36q20-4 36 6v46q-18-9-36-4zM100 36q-20-4-36 6v46q18-9 36-4z" /><path className="b-thin" d="M28 50q10-1 20 4M28 64q10-1 20 4M92 50q-10-1-20 4M92 64q-10-1-20 4" />
  </>),
  cap: (<>
    <path className="b" d="M32 58h56v28q-28 16-56 0z" /><path className="a" d="M60 22l52 24-52 24L8 46z" /><path className="b-thin" d="M60 46l40 10v28" /><circle className="a" cx="100" cy="90" r="7" />
  </>),
};

export function Drawing({ art }: { art: Art }) {
  return (<svg className="drawing" viewBox="0 0 120 120" aria-hidden="true">{DRAWINGS[art]}</svg>);
}
