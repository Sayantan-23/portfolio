import Link from "next/link";

// The way into Work: rolling text and the arrow square.
export function WorkLink() {
  return (
    <Link className="wrap cta" href="/work">
      <span className="label mono"><span className="glyph sh qbr" aria-hidden="true" />Work</span>
      <span className="roll">
        <span className="roll-text">
          <span>See what I’m building</span>
          <span aria-hidden="true">See what I’m building</span>
        </span>
        <span className="go" aria-hidden="true">→</span>
      </span>
      <p className="mono">Personal projects · Opens the Work page</p>
    </Link>
  );
}
