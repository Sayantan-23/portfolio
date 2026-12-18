// Optional enhancements for the Monograph v3 study. The pages work without this file.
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
        tile.dataset.color = colors[k];
        tile.className = `tile sh ${tile.dataset.shape} ${colors[k]}`.replace(/\s+/g, " ");
        tile.style.setProperty("--rot", "0deg");
      });
    };
    deal();
    cells.forEach((c) => {
      const tile = tiles[c], at = "ABCD"[c % 4] + (Math.floor(c / 4) + 1);
      const turn = () => tile.style.setProperty("--rot", `${parseInt(tile.style.getPropertyValue("--rot") || 0) + 90}deg`);
      // Hover remixes the tile: it turns a quarter and morphs into a different shape (same colour).
      tile.addEventListener("pointerenter", () => {
        if (!still) {
          tile.dataset.shape = pick(shapes.filter((s) => s !== tile.dataset.shape));
          tile.className = `tile sh ${tile.dataset.shape} ${tile.dataset.color}`.replace(/\s+/g, " ");
          turn();
        }
        if (readout) readout.textContent = `${at} · ${names[tile.dataset.shape]}`;
      });
      tile.addEventListener("click", turn);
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

  // On touch screens the readout asks for a tap instead of a click.
  if (readout && !fine) readout.textContent = "Tap a tile";

  // Phone menu: a modal dialog. The close button, Esc and links close it with a sweep; a section link scrolls meanwhile.
  // It also closes if the window grows past the phone layout, where the header shows its own links again.
  const menu = document.getElementById("menu");
  if (menu) {
    const wide = matchMedia("(min-width: 761px)");
    // Closing plays the opening sweep backwards, then the dialog closes.
    const close = () => {
      if (!menu.open || "closing" in menu.dataset) return;
      if (still) return menu.close();
      menu.dataset.closing = "";
      const sweep = menu.animate({ clipPath: ["circle(150% at 100% 0)", "circle(0 at 100% 0)"] }, { duration: 450, easing: "cubic-bezier(.7, 0, .2, 1)", fill: "forwards" });
      sweep.finished.finally(() => { delete menu.dataset.closing; menu.close(); sweep.cancel(); });
    };
    document.querySelectorAll("[data-menu-open]").forEach((b) => b.addEventListener("click", () => menu.showModal()));
    menu.querySelectorAll("[data-menu-close], a").forEach((el) => el.addEventListener("click", close));
    menu.addEventListener("cancel", (e) => { e.preventDefault(); close(); }); // Esc
    wide.addEventListener("change", () => wide.matches && menu.open && menu.close());
  }

  // Heading key words: the full stop starts its trip at the beginning of the word, so it needs the word's width.
  const words = [...document.querySelectorAll(".h2 em")];
  const measure = () => words.forEach((w) => w.parentElement.style.setProperty("--w", `${w.offsetWidth}px`));
  measure();
  addEventListener("resize", measure);
  document.fonts && document.fonts.ready.then(measure);

  // Contact form, design only: pretend to send, then show the thank-you and replay the pieces in the closing line.
  const note = document.querySelector("[data-note]");
  if (note) {
    const status = note.querySelector("[data-status]");
    const send = note.querySelector("button[type=submit]");
    const footer = note.closest(".contact");
    note.addEventListener("submit", (e) => {
      e.preventDefault();
      send.disabled = true;
      status.className = "status mono";
      status.textContent = "Sending…";
      setTimeout(() => {
        note.reset();
        send.disabled = false;
        status.classList.add("ok");
        // the closing line is usually scrolled off by now, so three small pieces slot together beside the message too
        status.innerHTML = '<span class="mini" aria-hidden="true"><span class="sh qbr"></span><span class="sh ring"></span><span class="sh qtl"></span></span>Thanks, I’ll reply soon.';
        footer.classList.remove("sent");
        void footer.offsetWidth; // restart the pieces animation
        footer.classList.add("sent");
      }, 900);
    });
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
    cur.classList.toggle("is-link", !!e.target.closest("a, button, .tile:not(.empty), .kit-row"));
    cur.classList.toggle("on-acc", !!e.target.closest(".btn, .kit-row, .go, .c-acc"));
    cur.classList.remove("is-hidden");
  });
  document.addEventListener("pointerleave", () => cur.classList.add("is-hidden"));
  (function follow() {
    cx += (x - cx) * 0.25; cy += (y - cy) * 0.25;
    cur.style.transform = `translate(${cx}px, ${cy}px)`;
    requestAnimationFrame(follow);
  })();

  // Background shapes: every hero-tile-sized cell the pointer crosses in a light area gets a faint shape
  // that turns a quarter into place as it appears, then fades, so neighbours touch and form a short run of tiles.
  // The cells line up with the hero sheet's grid. Dark bands, the header and the sheet itself are skipped.
  const layer = Object.assign(document.createElement("div"), { className: "ambient" });
  layer.setAttribute("aria-hidden", "true");
  document.body.append(layer);
  const kinds = ["", "qtl", "qtr", "qbl", "qbr", "arch", "ring", "dots", "disc"];
  const tones = ["c-mute", "c-mute", "c-tint"];
  const pickOne = (list) => list[Math.floor(Math.random() * list.length)];
  const SCALE = 0.75; // shapes are three quarters of a hero tile
  const dark = [...document.querySelectorAll(".band.night, .contact")];
  let last = "", alive = 0;
  addEventListener("pointermove", (e) => {
    if (e.target.closest(".band.night, .contact, .header, .sheet")) { last = ""; return; }
    const ref = art && art.querySelector(".tile");
    const t = Math.round((ref ? ref.offsetWidth : 104) * SCALE);
    const box = art ? art.getBoundingClientRect() : { left: 0, top: 0 };
    const ox = box.left + scrollX, oy = box.top + scrollY;
    const col = Math.floor((e.pageX - ox) / t), row = Math.floor((e.pageY - oy) / t);
    const key = `${col},${row}`;
    if (key === last || alive > 28) return;
    last = key;
    const left = ox + col * t, top = oy + row * t;
    if (left < 0 || left + t > document.documentElement.clientWidth) return; // never widen the page
    // A cell that reaches into a dark band is cut off at the band's edge, so no shape shows on the dark areas.
    let cutTop = 0, cutBottom = 0;
    for (const d of dark) {
      const r = d.getBoundingClientRect(), dt = r.top + scrollY, db = r.bottom + scrollY;
      if (dt >= top + t || db <= top) continue;
      if (dt > top) cutBottom = Math.max(cutBottom, top + t - dt); else cutTop = Math.max(cutTop, db - top);
    }
    if (cutTop + cutBottom >= t) return;
    const g = document.createElement("span");
    g.className = `ghost sh ${pickOne(kinds)} ${pickOne(tones)}`;
    Object.assign(g.style, { left: `${left}px`, top: `${top}px`, width: `${t}px`, height: `${t}px` });
    if (cutTop || cutBottom) g.style.clipPath = `inset(${cutTop}px 0 ${cutBottom}px 0)`;
    layer.append(g); alive++;
    g.addEventListener("animationend", function done(ev) {
      if (ev.pseudoElement) return; // the shape's own turn also ends; wait for the fade
      g.removeEventListener("animationend", done); g.remove(); alive--;
    });
  });
})();
