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

  // Theme switch: the folded page corner. Clicking it (or Enter/Space) peels this sheet back from the top-right along a
  // diagonal fold, revealing the other theme underneath; the folded flap crosses the page and leaves at the bottom left.
  // Pulling the corner a little toward the page (mouse or pen) does the same.
  const root = document.documentElement;
  const fold = document.querySelector(".fold");
  if (fold) {
    const sync = () => fold.setAttribute("aria-pressed", String(root.dataset.theme === "dark"));
    fold.hidden = false;
    const art = fold.querySelector("svg");
    if (still && art && art.pauseAnimations) { art.setCurrentTime(1.9); art.pauseAnimations(); } // ring rests mid-edge
    sync();
    let busy = false;
    const peel = () => {
      if (busy) return;
      const next = root.dataset.theme === "dark" ? "light" : "dark";
      const apply = () => { root.dataset.theme = next; sync(); try { localStorage.setItem("theme", next); } catch (e) {} };
      if (still || !document.startViewTransition) return apply();
      busy = true;
      const flap = document.createElement("div");
      flap.className = "peel";
      flap.style.setProperty("--peel-back", getComputedStyle(root).getPropertyValue("--back")); // back of the sheet being peeled
      const t = document.startViewTransition(() => { apply(); document.body.append(flap); });
      t.ready.then(() => {
        // The same curled shapes as the corner's drawing (0-100 box), scaled to size d and pinned to the top-right.
        const W = innerWidth, s = fold.offsetWidth, far = 1.3 * (innerWidth + innerHeight);
        const at = (d, pts) => pts.replace(/(-?[\d.]+) (-?[\d.]+)/g, (m, x, y) => `${(W - d + x * d / 100).toFixed(1)} ${(y * d / 100).toFixed(1)}`);
        const hole = (d) => `path("${at(d, "M0 0 L100 0 L100 100 C76 64 40 30 0 0 Z")}")`;                                  // where the sheet has lifted away
        const flapAt = (d) => `path("${at(d, "M0 0 C40 30 76 64 100 100 C84 98 46 96 22 84 C10 74 3 40 0 0 Z")}")`;          // the curl, rolling across
        const timing = { duration: 950, easing: "cubic-bezier(.65, 0, .25, 1)" };
        root.animate({ clipPath: [hole(s), hole(far)] }, { ...timing, pseudoElement: "::view-transition-new(root)" });
        root.animate({ clipPath: [flapAt(s), flapAt(far)] }, { ...timing, pseudoElement: "::view-transition-new(peel)" });
      }).catch(() => {});
      t.finished.finally(() => { flap.remove(); busy = false; });
    };
    let start = null, pulled = false;
    fold.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "touch") return; // on touch screens a tap is enough; dragging there would fight scrolling
      start = [e.clientX, e.clientY]; pulled = false;
      fold.setPointerCapture(e.pointerId);
    });
    fold.addEventListener("pointermove", (e) => {
      if (!start || pulled) return;
      const pull = (start[0] - e.clientX) + (e.clientY - start[1]); // toward the page: left and down
      fold.style.setProperty("--s", `${66 + Math.max(0, pull)}px`); // the corner lifts with the pull
      if (pull > 22) { pulled = true; fold.style.removeProperty("--s"); peel(); }
    });
    const release = () => { start = null; fold.style.removeProperty("--s"); };
    fold.addEventListener("pointerup", release);
    fold.addEventListener("pointercancel", release);
    fold.addEventListener("click", () => { if (pulled) { pulled = false; return; } peel(); });
  }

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
