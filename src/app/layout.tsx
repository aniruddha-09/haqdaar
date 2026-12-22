import type { Metadata, Viewport } from "next";
import Link from "next/link";
import "@fontsource-variable/anek-latin/standard.css";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Haqdaar: find the government schemes you can claim", template: "%s | Haqdaar" },
  description: "Fill in one sentence about yourself and see which Indian government schemes you may qualify for, the papers you need and where to apply.",
};
export const viewport: Viewport = { themeColor: "#ffc31f" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <header className="top">
          <div className="wrap">
            <Link href="/" className="brand"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12.500l5 5.500L20 5.500" /></svg>Haqdaar</Link>
            <nav aria-label="Main"><Link href="/schemes">All schemes</Link><Link href="/about">About</Link></nav>
          </div>
        </header>
        <main id="main">{children}</main>
        <footer className="foot">
          <div className="wrap">
            <p>Haqdaar means someone who has a right to something.</p>
            <p>An independent project, not a government website. It is free, and applying to these schemes never needs an agent.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
