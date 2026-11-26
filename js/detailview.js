// Detail page markup: big title, the two lines again as a lede, then why / how / not / carry / now, and prev/next.
((FX) => {
  const { esc, fmt } = FX;
  const L = (t) => t[FX.lang];
  const pad = (n) => String(n).padStart(2, "0");

  const sec = (key, inner, cls = "") =>
    `<section class="d-sec reveal ${cls}"><h3 class="d-label">${esc(L(FX.UI.d[key]))}</h3>${inner}</section>`;

  const list = (arr, cls) =>
    `<ol class="${cls}">${arr.map((t, i) => `<li style="--i:${i}"><span class="d-n" aria-hidden="true">${pad(i + 1)}</span><span>${fmt(L(t))}</span></li>`).join("")}</ol>`;

  function nav(i) {
    const items = FX.ITEMS, n = items.length;
    const p = items[(i - 1 + n) % n], q = items[(i + 1) % n];
    const link = (it, dir) =>
      `<a class="d-go d-go-${dir}" href="#${it.id}" data-nav="${it.id}" data-magnetic>` +
      `<span class="d-go-k">${esc(L(FX.UI.d[dir]))}</span><span class="d-go-t">${esc(L(it.title))}</span></a>`;
    return `<nav class="d-nav" aria-label="${esc(L(FX.UI.index))}">${link(p, "prev")}${link(q, "next")}</nav>`;
  }

  FX.detailView = (it) => {
    const i = FX.ITEMS.indexOf(it), D = FX.DETAIL[it.id] || {}, U = FX.UI.d;
    const meta = [it.meta ? fmt(L(it.meta)) : "", `<span class="st">${esc(L(it.st))}</span>`].filter(Boolean).join("<i aria-hidden=\"true\"></i>");
    let h =
      `<header class="d-head">` +
      `<p class="d-count" aria-hidden="true"><b>${pad(i + 1)}</b> / ${pad(FX.ITEMS.length)}</p>` +
      `<h2 id="d-title" class="d-title">${esc(L(it.title))}</h2>` +
      `<p class="d-meta">${meta}</p>` +
      `<div class="d-lede"><p class="d-x"><span>${fmt(L(it.x))}</span></p><p class="d-y"><span class="mk">${fmt(L(it.y))}</span></p></div>` +
      `</header>`;
    if (D.why) h += sec("why", `<p class="d-why">${fmt(L(D.why))}</p>`);
    if (D.how) h += sec("how", list(D.how, "d-how"));
    if (D.diagram) h += `<section class="d-sec d-diagram reveal">${FX.osdiag.html()}</section>`;
    if (D.not?.length) h += sec("not", `<ul class="d-not">${D.not.map((t) => `<li>${fmt(L(t))}</li>`).join("")}</ul>`);
    if (D.carry) h += sec("carry", `<blockquote class="d-carry">${fmt(L(D.carry))}</blockquote>`);
    if (D.now) {
      const next = D.next ? `<p class="d-next"><span>${esc(L(U.next))}</span>${fmt(L(D.next))}</p>` : "";
      const repo = D.link ? `<a class="more d-repo" href="${esc(D.link)}" target="_blank" rel="noopener">${esc(L(U.repo))}<i aria-hidden="true"></i></a>` : "";
      h += sec("now", `<p class="d-now"><span class="sweep" aria-hidden="true"></span>${fmt(L(D.now))}</p>${next}${repo}`, "d-sec-now");
    }
    return h + nav(i);
  };
})(window.FX);
