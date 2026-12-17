// 96 shapes that drift sideways and turn as the page scrolls (CSS scroll timelines in globals.css).
const pattern = ["qtl c-acc", "c-ink", "ring c-mute", "qbr c-ink", "c-tone", "disc c-acc", "qtr c-mute", "dots c-ink", "qbl c-acc", "c-mute", "arch c-ink", "qtl c-tone"];

export function ShapeStrip() {
  return (
    <div className="strip" aria-hidden="true">
      <div className="track">
        {Array.from({ length: 96 }, (_, i) => (
          <span className={`sh ${pattern[i % pattern.length]}`} key={i} />
        ))}
      </div>
    </div>
  );
}
