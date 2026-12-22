import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "./globals.css";
import { siteTitle, siteUrl } from "@/lib/seo";
import { PageEffects } from "@/components/site/page-effects";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: "%s — Sayantan Ghosh",
  },
};

// Runs before first paint: the saved theme (or the system's), and .js for the parts that need JavaScript.
const headScript = `(function(){var r=document.documentElement;r.classList.add("js");try{var t=localStorage.getItem("theme");r.dataset.theme=t==="dark"||t==="light"?t:matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}catch(e){}})()`;

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    // data-scroll-behavior lets Next.js turn smooth scrolling off while it jumps to the top of a new page
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: headScript }} />
      </head>
      {/* extensions such as ColorZilla add attributes to <body> before React loads; ignore them on this element only */}
      <body id="top" suppressHydrationWarning>
        <a className="skip" href="#main">
          Skip to content
        </a>
        {children}
        <PageEffects />
      </body>
    </html>
  );
}
