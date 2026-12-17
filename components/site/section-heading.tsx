import type { CSSProperties } from "react";

/* Two-line heading. The key word is split into letters that fill and lean as the blue full stop
   travels under them (CSS scroll timelines; page-effects.tsx measures the word's width as --w).
   Screen readers get the plain word. */
export function SectionHeading({ id, lead, before = "", word }: { id: string; lead: string; before?: string; word: string }) {
  return (
    <h2 className="h2" id={id}>
      <span className="hl">{lead}</span>{" "}
      <span className="hl in">
        {before}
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
    </h2>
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
