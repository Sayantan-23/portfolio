"use client";
import { useEffect, useState, type CSSProperties } from "react";
import { deal, flyFrom, otherShape, shapeName, startingSheet, type Tile } from "@/lib/tiles";

const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export function TileSheet() {
  const [sheet, setSheet] = useState<Tile[]>(startingSheet);
  const [round, setRound] = useState(0); // a new round remounts the tiles, replaying the fly-in
  const [ready, setReady] = useState(false);
  const [readout, setReadout] = useState("Click a tile");

  // A new arrangement on every visit; the tiles wait (CSS, data-ready) until it is dealt.
  useEffect(() => {
    setSheet(deal()); // eslint-disable-line react-hooks/set-state-in-effect -- random, so it cannot run during server rendering
    setReady(true);
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) setReadout("Tap a tile"); // touch screens
  }, []);

  const update = (i: number, change: (tile: NonNullable<Tile>) => Partial<NonNullable<Tile>>) =>
    setSheet((all) => all.map((tile, k) => (k === i && tile ? { ...tile, ...change(tile) } : tile)));

  return (
    <figure className="sheet">
      <div className="cols" aria-hidden="true">
        {"ABCD".split("").map((c) => <span key={c}>{c}</span>)}
      </div>
      <div className="rows-l" aria-hidden="true">
        {[1, 2, 3, 4].map((r) => <span key={r}>{r}</span>)}
      </div>
      <div className="art" aria-hidden="true" data-ready={ready || undefined}>
        {sheet.map((tile, i) => {
          const [fx, fy, fr] = flyFrom[i];
          const style = { "--i": i, "--fx": `${fx}px`, "--fy": `${fy}px`, "--fr": `${fr}deg`, "--rot": `${tile?.rot ?? 0}deg` } as CSSProperties;
          if (!tile) return <span className="tile sh empty" style={style} key={`${round}-${i}`} />;
          const at = "ABCD"[i % 4] + (Math.floor(i / 4) + 1);
          return (
            <span
              className={`tile sh ${tile.shape} ${tile.color}`}
              style={style}
              key={`${round}-${i}`}
              // Hover remixes the tile: it turns a quarter and becomes a different shape, same colour.
              onPointerEnter={() => {
                const shape = reducedMotion() ? tile.shape : otherShape(tile.shape);
                if (!reducedMotion()) update(i, (t) => ({ shape, rot: t.rot + 90 }));
                setReadout(`${at} · ${shapeName(shape)}`);
              }}
              onClick={() => update(i, (t) => ({ rot: t.rot + 90 }))}
            />
          );
        })}
      </div>
      <figcaption className="readout mono">
        <button
          className="shuffle mono"
          type="button"
          onClick={() => {
            setSheet(deal());
            setRound((r) => r + 1);
          }}
        >
          <span aria-hidden="true">↻</span> Reshuffle
        </button>
        <output aria-hidden="true">{readout}</output>
      </figcaption>
    </figure>
  );
}
