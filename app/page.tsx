import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { Hero } from "@/components/home/hero";
import { ShapeStrip } from "@/components/home/shape-strip";
import { About } from "@/components/home/about";
import { Experience } from "@/components/home/experience";
import { Toolkit } from "@/components/home/toolkit";
import { Education } from "@/components/home/education";
import { WorkLink } from "@/components/home/work-link";

export default function Home() {
  return (
    <>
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
