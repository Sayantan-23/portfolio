import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { Hero } from "@/components/home/hero";
import { ShapeStrip } from "@/components/home/shape-strip";
import { About } from "@/components/home/about";
import { Experience } from "@/components/home/experience";
import { Toolkit } from "@/components/home/toolkit";
import { Education } from "@/components/home/education";
import { WorkLink } from "@/components/home/work-link";
import { pageMetadata, personJsonLd } from "@/lib/seo";

export const metadata = pageMetadata(
  "/",
  "Software engineer in Kolkata building web and mobile apps and the APIs and data systems behind them.",
);

// Rebuild daily so the years of experience in the hero move on without a deploy.
export const revalidate = 86400;

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
      <SiteHeader />
      <main id="main">
        <Hero />
        <ShapeStrip />
        <About />
        <Experience />
        <Toolkit />
        <Education />
        <WorkLink />
      </main>
      <SiteFooter />
    </>
  );
}
