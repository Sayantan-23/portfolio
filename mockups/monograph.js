// Optional enhancements for the Monograph study. The pages work without this file.
(() => {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;

  // A new tile arrangement on every visit; empty cells keep the silhouette.
  const art = document.querySelector("[data-art]");
  if (art) {
    const shapes = ["", "qtl", "qtr", "qbl", "qbr", "arch", "ring", "dots", "qbr", "qtl"];
    const colors = ["c-ink", "c-ink", "c-ink", "c-acc", "c-acc", "c-tone", "c-mute"];
    const pick = (list) => list[Math.floor(Math.random() * list.length)];
    art.querySelectorAll(".tile:not(.empty)").forEach((tile) => {
      tile.className = `tile ${pick(shapes)} ${pick(colors)}`.replace(/\s+/g, " ");
    });
  }

  if (still || !fine) return;

  // Ring and dot cursor; the ring grows over anything clickable.
  const ring = Object.assign(document.createElement("div"), { className: "cursor is-hidden" });
  const dot = Object.assign(document.createElement("div"), { className: "cursor-dot is-hidden" });
  document.body.append(ring, dot);
  document.documentElement.classList.add("has-cursor");
  let x = -100, y = -100, rx = x, ry = y;
  addEventListener("pointermove", (e) => {
    x = e.clientX; y = e.clientY;
    dot.style.transform = `translate(${x}px, ${y}px)`;
    ring.classList.toggle("is-link", !!e.target.closest("a, button, .tile:not(.empty), .row"));
    ring.classList.remove("is-hidden"); dot.classList.remove("is-hidden");
  });
  document.addEventListener("pointerleave", () => { ring.classList.add("is-hidden"); dot.classList.add("is-hidden"); });
  (function follow() {
    rx += (x - rx) * 0.18; ry += (y - ry) * 0.18;
    ring.style.transform = `translate(${rx}px, ${ry}px)`;
    requestAnimationFrame(follow);
  })();

  // Faint shapes left behind in the hero's empty space.
  const hero = document.querySelector(".hero");
  if (!hero) return;
  hero.style.position = "relative";
  let lx = 0, ly = 0, alive = 0;
  hero.addEventListener("pointermove", (e) => {
    if (e.target.closest("a, h1, p, .art, .chips") || alive > 10) return;
    if (Math.hypot(e.clientX - lx, e.clientY - ly) < 110) return;
    lx = e.clientX; ly = e.clientY;
    const box = hero.getBoundingClientRect();
    const g = document.createElement("span");
    const shape = ["", "qtl", "qtr", "qbl", "qbr", "ring"][Math.floor(Math.random() * 6)];
    g.className = `trail ${shape} ${Math.random() < 0.25 ? "c-acc" : "c-mute"}`;
    g.style.left = `${Math.round((e.clientX - box.left) / 48) * 48 - 24}px`;
    g.style.top = `${Math.round((e.clientY - box.top) / 48) * 48 - 24}px`;
    hero.prepend(g); alive++;
    g.addEventListener("animationend", () => { g.remove(); alive--; });
  });
})();
