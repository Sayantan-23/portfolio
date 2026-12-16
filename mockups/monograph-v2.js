// Optional enhancements for the Monograph v2 study. The pages work without this file.
(() => {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const names = { qtl: "quarter", qtr: "quarter", qbl: "quarter", qbr: "quarter", arch: "arch", ring: "ring", dots: "dots", "": "square" };

  // A new tile arrangement on every visit. The colours are a fixed mix (so every sheet is balanced),
  // only their places change, and two accent tiles never touch. Clicking a tile turns it a quarter.
  const art = document.querySelector("[data-art]");
  const readout = document.querySelector("[data-readout]");
  const shuffleBtn = document.querySelector("[data-shuffle]");
  if (art) {
    const tiles = [...art.querySelectorAll(".tile")];
    const cells = tiles.map((t, i) => i).filter((i) => !tiles[i].classList.contains("empty"));
    const mix = ["c-ink", "c-ink", "c-ink", "c-ink", "c-ink", "c-acc", "c-acc", "c-acc", "c-tone", "c-tone", "c-mute", "c-mute"];
    const shapes = ["", "qtl", "qtr", "qbl", "qbr", "arch", "ring", "dots", "qbr", "qtl"];
    const pick = (list) => list[Math.floor(Math.random() * list.length)];
    const shuffled = (list) => list.map((v) => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map((p) => p[1]);
    const touching = (a, b) => (Math.abs(a - b) === 4) || (Math.abs(a - b) === 1 && Math.floor(a / 4) === Math.floor(b / 4));
    const deal = () => {
      let colors;
      for (let n = 0; n < 200; n++) {
        colors = shuffled(mix.slice(0, cells.length));
        const acc = cells.filter((c, k) => colors[k] === "c-acc");
        if (!acc.some((a) => acc.some((b) => a !== b && touching(a, b)))) break;
      }
      cells.forEach((c, k) => {
        const tile = tiles[c];
        tile.dataset.shape = pick(shapes);
        tile.className = `tile sh ${tile.dataset.shape} ${colors[k]}`.replace(/\s+/g, " ");
        tile.style.setProperty("--rot", "0deg");
      });
    };
    deal();
    cells.forEach((c) => {
      const tile = tiles[c], at = "ABCD"[c % 4] + (Math.floor(c / 4) + 1);
      tile.addEventListener("pointerenter", () => { if (readout) readout.textContent = `${at} · ${names[tile.dataset.shape]}`; });
      tile.addEventListener("click", () => tile.style.setProperty("--rot", `${parseInt(tile.style.getPropertyValue("--rot") || 0) + 90}deg`));
    });
    if (shuffleBtn) {
      shuffleBtn.hidden = false;
      shuffleBtn.addEventListener("click", () => {
        deal();
        if (still) return;
        tiles.forEach((t) => { t.style.animation = "none"; });
        void art.offsetWidth; // restart the fly-in
        tiles.forEach((t) => { t.style.animation = ""; });
      });
    }
  }

  // Light/dark switch. The new theme sweeps in as a growing quarter-circle.
  const root = document.documentElement;
  document.querySelectorAll(".theme").forEach((btn) => {
    const sync = () => btn.setAttribute("aria-pressed", String(root.dataset.theme === "dark"));
    btn.hidden = false;
    sync();
    btn.addEventListener("click", () => {
      const next = root.dataset.theme === "dark" ? "light" : "dark";
      const apply = () => { root.dataset.theme = next; sync(); try { localStorage.setItem("theme", next); } catch (e) {} };
      if (still || !document.startViewTransition) return apply();
      // A quarter-circle sweeps out from the top-right corner, near the switch.
      document.startViewTransition(apply).ready.then(() => {
        root.animate(
          { clipPath: ["inset(0 0 100% 100% round 0 0 0 100%)", "inset(0 0 -100% -100% round 0 0 0 100%)"] },
          { duration: 800, easing: "cubic-bezier(.7, 0, .2, 1)", pseudoElement: "::view-transition-new(root)" }
        );
      });
    });
  });

  if (still || !fine) return;

  // Square cursor that turns into a quarter-circle over anything clickable.
  const cur = Object.assign(document.createElement("div"), { className: "cursor is-hidden" });
  document.body.append(cur);
  document.documentElement.classList.add("has-cursor");
  let x = -100, y = -100, cx = x, cy = y;
  addEventListener("pointermove", (e) => {
    x = e.clientX; y = e.clientY;
    cur.classList.toggle("is-link", !!e.target.closest("a, button, .tile:not(.empty), .layer"));
    cur.classList.toggle("on-acc", !!e.target.closest(".btn, .layer, .go, .c-acc"));
    cur.classList.remove("is-hidden");
  });
  document.addEventListener("pointerleave", () => cur.classList.add("is-hidden"));
  (function follow() {
    cx += (x - cx) * 0.25; cy += (y - cy) * 0.25;
    cur.style.transform = `translate(${cx}px, ${cy}px)`;
    requestAnimationFrame(follow);
  })();

  // Faint shapes left behind in the hero's empty space, snapped to the tile grid.
  const hero = document.querySelector(".hero");
  if (!hero) return;
  let lx = 0, ly = 0, alive = 0;
  hero.addEventListener("pointermove", (e) => {
    if (e.target.closest("a, h1, p, dl, .sheet") || alive > 10) return;
    if (Math.hypot(e.clientX - lx, e.clientY - ly) < 100) return;
    lx = e.clientX; ly = e.clientY;
    const box = hero.getBoundingClientRect();
    const g = document.createElement("span");
    const shape = ["", "qtl", "qtr", "qbl", "qbr", "ring"][Math.floor(Math.random() * 6)];
    g.className = `trail sh ${shape} ${Math.random() < 0.35 ? "c-tint" : "c-mute"}`;
    g.style.left = `${Math.round((e.clientX - box.left) / 44) * 44 - 22}px`;
    g.style.top = `${Math.round((e.clientY - box.top) / 44) * 44 - 22}px`;
    hero.prepend(g); alive++;
    g.addEventListener("animationend", () => { g.remove(); alive--; }, { once: true });
  });
})();
