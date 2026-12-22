import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap page prose">
      <h1>This page is not here</h1>
      <p>The link may be old or mistyped.</p>
      <Link className="button" href="/schemes">See all schemes</Link>
    </div>
  );
}
