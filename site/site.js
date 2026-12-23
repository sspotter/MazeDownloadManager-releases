// On the long pages only the M shows at first: scrolling draws the arrow out of it, down to the
// download button. The short pages' arrow draws itself once, to the button beside it. The progress
// window's nine real screenshots step with the scroll. With reduced motion, or without scripts, the
// arrow is there whole and one screenshot shows.
(() => {
  const spine = document.querySelector(".spine");
  if (!spine || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const fill = spine.querySelector(".fill"), tip = spine.querySelector(".tip");
  const eight = document.querySelector(".eight");
  const scrolls = "scroll" in spine.dataset; // the long pages: drawn by scrolling
  const frames = eight ? [...eight.querySelectorAll(".frames img")] : [];
  const pct = eight && eight.querySelector(".pct");
  const at = [2, 14, 27, 40, 52, 65, 78, 84, 100]; // what each screenshot's window said
  // The section is pinned only while all of it fits on the screen; else it scrolls by as a still.
  const stick = eight && eight.querySelector(".stick");
  const fit = () => {
    if (!eight) return;
    const root = document.documentElement.classList;
    root.add("scrub");
    root.toggle("scrub", stick.offsetHeight <= innerHeight + 1);
  };
  fit();
  let queued = false, shown = -1, drop = 0;
  const tipFull = tip.getBoundingClientRect().width || 40;

  function draw() {
    queued = false;
    const box = spine.getBoundingClientRect(), vh = innerHeight;
    // The tip rests in the lower part of the screen; the last stretch brings it to the button.
    const max = document.documentElement.scrollHeight - vh;
    const left = max - scrollY;
    const rest = vh * 0.8;
    if (scrolls) drop = Math.min(1, scrollY / (vh * 0.5));
    const y = Math.min(box.height, Math.max(0, rest - box.top) * drop);
    const end = left < vh * 0.5 ? box.height - (box.height - y) * (left / (vh * 0.5)) : y;
    const h = Math.min(box.height, end);
    fill.style.transform = `scaleY(${h / box.height})`;
    tip.style.transform = `translateY(${h}px) scale(${Math.min(1, h / tipFull)})`;
    if (frames.length && document.documentElement.classList.contains("scrub")) {
      const e = eight.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -e.top / (e.height - vh)));
      const i = Math.min(frames.length - 1, Math.floor(p * 1.08 * frames.length));
      // Every frame is decoded once near, so none flashes in empty.
      if (e.top < vh * 2) for (const f of frames) if (f.dataset.src) { f.src = f.dataset.src; delete f.dataset.src; }
      if (i !== shown && (frames[i].complete && frames[i].naturalWidth)) {
        frames.forEach((f, k) => f.classList.toggle("on", k === i));
        pct.textContent = at[i] + "%";
        shown = i;
      }
    }
  }
  const ask = () => { if (!queued) { queued = true; requestAnimationFrame(draw); } };
  addEventListener("scroll", ask, { passive: true });
  addEventListener("resize", () => { fit(); ask(); });
  new ResizeObserver(ask).observe(document.body);
  frames.forEach((f) => f.addEventListener("load", ask));
  if (scrolls) return draw();
  // Once, on arrival: the arrow comes out of the M.
  const t0 = performance.now();
  (function out(t) {
    const k = Math.min(1, Math.max(0, (t - t0 - 200) / 1000));
    drop = 1 - Math.pow(1 - k, 4);
    draw();
    if (k < 1) requestAnimationFrame(out);
  })(t0);
})();

// Back to the top: the logo, past the first screen. It turns over so its arrow points up.
(() => {
  const up = document.createElement("button");
  up.className = "up";
  up.type = "button";
  up.setAttribute("aria-label", "Back to top");
  up.title = "Back to top";
  up.innerHTML = '<svg viewBox="50 60 220 220" aria-hidden="true"><path stroke="#fff" d="M80 206V87l80 75 80-75v119"/><path stroke="#57cc5a" d="M160 177v76m-30-31l30 31 31-31"/></svg>';
  up.onclick = () => {
    scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    up.blur();
  };
  const show = () => up.classList.toggle("on", scrollY > innerHeight * 0.8);
  document.body.append(up);
  addEventListener("scroll", show, { passive: true });
  show();
})();
