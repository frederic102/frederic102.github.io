// Work OS architecture diagram: scattered fragments converge into one core as you scroll (--p 0..1 on the wrapper).
// Without JS/GSAP or with reduced motion --p stays 1: a static, complete diagram.
((FX) => {
  const L = (t) => t[FX.lang];
  const { esc } = FX;
  const CX = 480, CY = 235;
  // eleven apps on one core, all in one: three per side, five underneath (e-approval, finance, accounting, closing, labor)
  const run = [[235, 175], [235, 235], [235, 295], [725, 175], [725, 235], [725, 295], [110, 360], [295, 360], [480, 360], [665, 360], [850, 360]];
  const fragSpots = [[-430, -150, -14], [-390, 40, 9], [-300, -190, 22], [-420, 140, -8], [380, -170, 12], [430, 20, -20], [300, 170, 7], [-120, -200, -5], [140, 190, 16]];

  const box = (x, y, w, h, cls, label, i) =>
    `<g class="${cls}" style="--i:${i}"><rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="9"/>` +
    `<text x="${x}" y="${y + 5}" text-anchor="middle">${esc(label)}</text></g>`;
  const edge = (x, y, cls, i) => `<path class="edge ${cls}" pathLength="1" style="--i:${i}" d="M${x} ${y} L${CX} ${CY}"/>`;

  // three kinds of scattered pieces: a file version, a chat bubble, spreadsheet cells
  const piece = (k) => k === 0
    ? `<path d="M-15 -20 H6 L15 -11 V20 H-15 Z M6 -20 V-11 H15"/><path d="M-8 2 H8 M-8 10 H4"/>`
    : k === 1
      ? `<path d="M-20 -14 H20 V10 H-4 L-14 19 V10 H-20 Z"/><path d="M-12 -5 H12"/>`
      : `<path d="M-18 -14 H18 V14 H-18 Z M-18 0 H18 M-6 -14 V14 M6 -14 V14"/>`;

  function html() {
    const O = FX.OS, u = O.ui;
    const frags = fragSpots.map(([sx, sy, r], i) =>
      `<g class="frag" style="--sx:${sx};--sy:${sy};--r:${r}"><g transform="translate(${CX} ${CY})">${piece(i % 3)}</g></g>`).join("");
    const flow = O.flow.map((t, i) => {
      const x = 40 + i * 240;
      return box(x + 100, 41, 200, 42, "n flow", L(t), i) +
        (i < 3 ? `<path class="edge flow-arrow" pathLength="1" style="--i:${i}" d="M${x + 204} 41 H${x + 236} M${x + 228} 36 L${x + 236} 41 L${x + 228} 46"/>` : "");
    }).join("");
    const nodes = run.map(([x, y], i) => box(x, y, 170, 38, "n run", L(O.run[i]), i)).join("") + box(CX, 105, 480, 38, "n pmo", L(O.pmo), 0);
    const edges = run.map(([x, y], i) => edge(x, y, "run", i)).join("") +
      `<path class="edge pmo-edge" pathLength="1" d="M${CX} 124 V${CY}"/>`;
    const sealed = O.sealed.map((t, i) => {
      const x = 40 + i * 300;
      return `<g class="sealed" style="--i:${i}"><rect x="${x}" y="412" width="280" height="56" rx="9"/>` +
        `<path class="lock" d="M${x + 24} 436 v-6 a6 6 0 0 1 12 0 v6 M${x + 21} 436 h18 v14 h-18 Z"/>` +
        `<text x="${x + 52}" y="445">${esc(L(t))}</text></g>`;
    }).join("");
    const list = `<ul class="sr"><li>${O.flow.map((t) => esc(L(t))).join(" > ")}</li>` +
      `<li>${esc(L(u.running))}: ${O.run.map((t) => esc(L(t))).join(", ")}</li>` +
      `<li>${esc(L(O.pmo))}</li><li>${esc(L(u.sealed))}: ${O.sealed.map((t) => esc(L(t))).join(", ")}</li></ul>`;
    return `<figure class="osd" data-osd><figcaption class="osd-cap">${esc(L(u.title))}</figcaption>${list}` +
      `<div class="osd-scroll" tabindex="0" role="group" aria-label="${esc(L(u.title))}"><svg viewBox="0 0 960 490" aria-hidden="true" focusable="false">` +
      `${edges}<g class="n core"><circle cx="${CX}" cy="${CY}" r="58"/><text x="${CX}" y="${CY - 2}" text-anchor="middle">${esc(L(O.core))}</text></g>` +
      `${nodes}${flow}${sealed}${frags}</svg></div>` +
      `<p class="osd-key" aria-hidden="true"><span class="k-run">${esc(L(u.running))}</span><span class="k-seal">${esc(L(u.sealed))}</span></p></figure>`;
  }

  // detail page: no page scroll to scrub against, so the diagram assembles once when it comes into view
  function play(fig) {
    if (!fig || !window.gsap || FX.RM.matches) return;
    window.gsap.fromTo(fig, { "--p": 0 }, { "--p": 1, duration: 2.2, ease: "power2.inOut" });
  }

  FX.osdiag = { html, play };
})(window.FX);
