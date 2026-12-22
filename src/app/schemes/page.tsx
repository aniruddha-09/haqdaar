import type { Metadata } from "next";
import { Browse } from "@/components/browse";
import { SCHEMES } from "@/lib/schemes";

export const metadata: Metadata = { title: "All schemes" };

export default function AllSchemes() {
  return (
    <div className="wrap page">
      <h1>All {SCHEMES.length} schemes</h1>
      <Browse />
    </div>
  );
}
