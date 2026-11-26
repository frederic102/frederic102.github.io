// Card reenactments: a small mock UI per product that loops through what it does while the card is on screen.
// Rendered at the last step (the static state for reduced motion and no-script); the loop pauses offscreen.
((FX) => {
  const { esc } = FX;
  const L = (t) => t[FX.lang];
  const STEP_MS = 1900;

  const trove = (C) =>
    `<div class="tv-phone"><div class="tv-vf"><i class="tv-sun"></i><i class="tv-hill"></i></div>` +
    `<p class="tv-lens mono">${C.lens.map((l, i) => `<span class="${i === 0 ? "on" : ""}">${l}</span>`).join("")}</p>` +
    `<p class="tv-gal mono">${esc(L(C.gallery))}<span><i></i><i></i><i class="new"></i></span></p></div>` +
    `<i class="tv-fly" aria-hidden="true"></i>` +
    `<div class="tv-srv"><p class="mono">${esc(L(C.server))}</p><p class="tv-n"><b class="a">1,284</b><b class="b">1,285</b> <span class="mono">${esc(L(C.photos))}</span></p>` +
    `<p class="tv-wifi mono">${esc(L(C.wifi))}</p></div>`;

  const mida = (C) =>
    `<div class="md-win"><p class="md-url mono">${esc(C.url)}</p>` +
    `<div class="md-row"><span>${esc(C.file)}</span><i class="md-bar"><b></b></i></div>` +
    `<p class="md-chk mono"><span>${esc(L(C.video))} ${esc(L(C.ok))}</span><span>${esc(L(C.audio))} ${esc(L(C.ok))}</span></p>` +
    `<ul class="md-out"><li>${esc(L(C.shrink))}</li><li>${esc(L(C.only))}</li></ul></div>`;

  const cue = (C) =>
    `<div class="cu-win"><p class="cu-keys mono">${C.keys.map((k) => `<span>${esc(L(k))}</span>`).join("")}</p>` +
    `<p class="cu-ask">${esc(L(C.ask))}</p><div class="cu-ans"><i class="l1"></i><i class="l2"></i>` +
    `<p class="cu-stop mono">${esc(L(C.stalled))}</p><i class="l3"></i><i class="l4"></i>` +
    `<p class="cu-back mono">${esc(L(C.backup))}</p></div></div>`;

  const crumb = (C) =>
    `<ul class="cr-in">${C.kinds.map((k, i) => `<li class="k${i}"><i></i><span class="mono">${esc(L(k))}</span></li>`).join("")}</ul>` +
    `<div class="cr-you"><p class="mono">${C.you}</p><ul>${C.themes.map(([t, n]) => `<li><span>${esc(L(t))}</span><b class="mono">${n}</b></li>`).join("")}</ul></div>` +
    `<div class="cr-today"><p class="mono">${C.today}</p><ol>${[1, 2, 3].map((n) => `<li><b class="mono">${n}</b><i></i></li>`).join("")}</ol></div>`;

  const BUILD = { trove, mida, cue, crumb };

  function stage(id) {
    const C = FX.CRE[id], n = C.steps.length;
    return `<div class="stage cre cre-${id}" data-cre="${id}" data-steps="${n}" data-step="${n - 1}">` +
      `<p class="cre-ex mono">${esc(L(FX.RE.example))}</p>` +
      `<div class="cre-ui" aria-hidden="true">${BUILD[id](C)}</div>` +
      `<p class="cre-cap mono"><span class="cre-n">${n}/${n}</span><span class="cre-t">${esc(L(C.steps[n - 1]))}</span></p></div>`;
  }

  function set(el, k) {
    const C = FX.CRE[el.dataset.cre], n = C.steps.length;
    el.dataset.step = k;
    el.querySelector(".cre-n").textContent = `${k + 1}/${n}`;
    el.querySelector(".cre-t").textContent = L(C.steps[k]);
  }

  let io = null;
  const timers = new Map();
  function stop(el) { clearInterval(timers.get(el)); timers.delete(el); }
  function start(el) {
    if (timers.has(el)) return;
    set(el, 0);
    timers.set(el, setInterval(() => set(el, (+el.dataset.step + 1) % +el.dataset.steps), STEP_MS));
  }
  // called after every render: loops only while a card is on screen, never under reduced motion
  function mount() {
    for (const el of [...timers.keys()]) stop(el);
    if (io) io.disconnect();
    if (FX.RM.matches || !("IntersectionObserver" in window)) return;
    io = new IntersectionObserver((es) => { for (const e of es) (e.isIntersecting ? start : stop)(e.target); }, { threshold: 0.35 });
    for (const el of FX.$$("[data-cre]")) io.observe(el);
  }

  FX.cardRe = { has: (id) => !!BUILD[id], stage, mount };
})(window.FX);
