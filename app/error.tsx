"use client";
import Link from "next/link";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main id="main" className="wrap message">
      <p className="label mono" aria-hidden="true">
        <span className="glyph sh qtl" />
        Error
      </p>
      <h1>Something didn’t come through.</h1>
      <p>Please try again in a moment.</p>
      <div className="actions">
        <button className="btn" type="button" onClick={reset}>
          Try again <span className="glyph sh" aria-hidden="true" />
        </button>
        <Link className="btn line" href="/">
          Return home
        </Link>
      </div>
    </main>
  );
}
