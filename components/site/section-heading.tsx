import type { CSSProperties } from "react";

/* Letters that drop in one after another, outlined, and ink as they land (the hero name's entry; CSS plays it on
   scroll, or on load at the top of the Work page). --k is each letter's place in the whole heading, so pass `from`
   to continue the count across lines. Words stay whole when a line wraps. Screen readers get the plain text. */
export function DropText({ text, from = 0 }: { text: string; from?: number }) {
  let k = from;
  const words = text.split(" ").filter(Boolean);
  return (
    <>
      <span className="sr">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <span key={w}>
            {w > 0 && " "}
            <span className="nw">
              {[...word].map((letter, i) => (
                <span className="dl" style={{ "--k": k++ } as CSSProperties} key={i}>
                  {letter}
                </span>
              ))}
            </span>
          </span>
        ))}
      </span>
    </>
  );
}

// Letters, not spaces, so the next line's --k carries on from here.
export const letterCount = (text: string) => text.replace(/\s/g, "").length;

/* Two-line heading. The lead drops in letter by letter; the key word is split into letters that fill and lean as the
   blue full stop travels under them (page-effects.tsx measures the word's width as --w). */
export function SectionHeading({
  id,
  lead,
  before = "",
  word,
  as: Tag = "h2",
}: {
  id: string;
  lead: string;
  before?: string;
  word: string;
  as?: "h1" | "h2";
}) {
  return (
    <Tag className="h2" id={id}>
      <span className="hl">
        <DropText text={lead} />
      </span>{" "}
      <span className="hl in">
        {before && (
          <>
            <DropText text={before} from={letterCount(lead)} />{" "}
          </>
        )}
        <span className="sr">{word}</span>
        <em aria-hidden="true" style={{ "--n": word.length } as CSSProperties}>
          {[...word].map((letter, j) => (
            <span className="ch" style={{ "--j": j } as CSSProperties} key={j}>
              {letter}
            </span>
          ))}
        </em>
        <span className="sq" aria-hidden="true" />
      </span>
    </Tag>
  );
}

// The small mono label above each section: a shape glyph and the section name.
export function SectionLabel({ shape, children, id }: { shape: string; children: string; id?: string }) {
  return (
    <p className="label mono" aria-hidden={id ? undefined : true}>
      <span className={`glyph sh ${shape}`} aria-hidden="true" />
      {id ? <span id={id}>{children}</span> : children}
    </p>
  );
}
