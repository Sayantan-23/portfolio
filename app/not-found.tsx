import Link from "next/link";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { SectionLabel } from "@/components/site/section-heading";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="wrap message">
        <SectionLabel shape="qbr">404</SectionLabel>
        <h1>This path ends here.</h1>
        <p>The page may have moved, or the project isn’t available to view.</p>
        <Link className="btn" href="/work">
          Back to work <span className="glyph sh" aria-hidden="true" />
        </Link>
      </main>
      <SiteFooter />
    </>
  );
}
