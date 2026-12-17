"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

const kinds = ["", "qtl", "qtr", "qbl", "qbr", "arch", "ring", "dots", "disc"];
const tones = ["c-mute", "c-mute", "c-tint"];
const pick = (list: string[]) => list[Math.floor(Math.random() * list.length)];
const SCALE = 0.75; // background shapes are three quarters of a hero tile
const DARK = ".band.night, .contact";

/* Optional enhancements for the public pages, which work without them:
   heading widths for the full-stop sweep, and (fine pointers, motion allowed) the custom cursor
   and the faint background shapes the pointer leaves on light areas. */
export function PageEffects() {
  const path = usePathname();
  const admin = path.startsWith("/admin");

  // Each heading's full stop starts its trip at the beginning of the key word, so it needs the word's width.
  // ResizeObserver also catches font loading and window resizes.
  useEffect(() => {
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const word = entry.target as HTMLElement;
        word.parentElement?.style.setProperty("--w", `${word.offsetWidth}px`);
      }
    });
    document.querySelectorAll(".h2 em").forEach((word) => observer.observe(word));
    return () => observer.disconnect();
  }, [path]);

  useEffect(() => {
    if (admin) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    // Square cursor that turns into a quarter-circle over anything clickable.
    const cursor = Object.assign(document.createElement("div"), { className: "cursor is-hidden" });
    const layer = Object.assign(document.createElement("div"), { className: "ambient" });
    layer.setAttribute("aria-hidden", "true");
    document.body.append(cursor, layer);
    document.documentElement.classList.add("has-cursor");

    let x = -100, y = -100, cx = x, cy = y, frame = 0, last = "", alive = 0;
    const follow = () => {
      cx += (x - cx) * 0.25;
      cy += (y - cy) * 0.25;
      cursor.style.transform = `translate(${cx}px, ${cy}px)`;
      frame = requestAnimationFrame(follow);
    };
    frame = requestAnimationFrame(follow);

    const move = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      const target = event.target instanceof Element ? event.target : document.body;
      cursor.classList.toggle("is-link", !!target.closest("a, button, .tile:not(.empty), .kit-row"));
      cursor.classList.toggle("on-acc", !!target.closest(".btn, .kit-row, .go, .c-acc"));
      cursor.classList.remove("is-hidden");

      // Every hero-tile-sized cell the pointer crosses on a light area gets a faint shape that turns into
      // place and fades. Cells line up with the hero sheet's grid; dark bands, the header and the sheet are skipped.
      if (target.closest(`${DARK}, .header, .sheet`)) return void (last = "");
      const art = document.querySelector(".art");
      const size = Math.round(((art?.querySelector(".tile") as HTMLElement | null)?.offsetWidth ?? 104) * SCALE);
      const box = art?.getBoundingClientRect() ?? { left: 0, top: 0 };
      const ox = box.left + scrollX, oy = box.top + scrollY;
      const col = Math.floor((event.pageX - ox) / size), row = Math.floor((event.pageY - oy) / size);
      const key = `${col},${row}`;
      if (key === last || alive > 28) return;
      last = key;
      const left = ox + col * size, top = oy + row * size;
      if (left < 0 || left + size > document.documentElement.clientWidth) return; // never widen the page
      // A cell reaching into a dark band is cut off at the band's edge.
      let cutTop = 0, cutBottom = 0;
      for (const band of document.querySelectorAll(DARK)) {
        const r = band.getBoundingClientRect(), bandTop = r.top + scrollY, bandBottom = r.bottom + scrollY;
        if (bandTop >= top + size || bandBottom <= top) continue;
        if (bandTop > top) cutBottom = Math.max(cutBottom, top + size - bandTop);
        else cutTop = Math.max(cutTop, bandBottom - top);
      }
      if (cutTop + cutBottom >= size) return;
      const ghost = document.createElement("span");
      ghost.className = `ghost sh ${pick(kinds)} ${pick(tones)}`;
      Object.assign(ghost.style, { left: `${left}px`, top: `${top}px`, width: `${size}px`, height: `${size}px` });
      if (cutTop || cutBottom) ghost.style.clipPath = `inset(${cutTop}px 0 ${cutBottom}px 0)`;
      layer.append(ghost);
      alive++;
      ghost.addEventListener("animationend", function done(e) {
        if (e.pseudoElement) return; // the shape's own turn ends first; wait for the fade
        ghost.removeEventListener("animationend", done);
        ghost.remove();
        alive--;
      });
    };
    const leave = () => cursor.classList.add("is-hidden");

    addEventListener("pointermove", move);
    document.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      cursor.remove();
      layer.remove();
      document.documentElement.classList.remove("has-cursor");
    };
  }, [admin]);

  return null;
}
