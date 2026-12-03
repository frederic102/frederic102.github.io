// Detail page markup: title and status label, then one flowing piece (no section labels), the Work OS diagram inline, prev/next.
((FX) => {
  const { esc, fmt } = FX;
  const L = (t) => t[FX.lang];
  const pad = (n) => String(n).padStart(2, "0");

  function nav(i) {
    const items = FX.ITEMS, n = items.length;
    const p = items[(i - 1 + n) % n], q = items[(i + 1) % n];
    const link = (it, dir) =>
      `<a class="d-go d-go-${dir}" href="#${it.id}" data-nav="${it.id}">` +
      `<span class="d-go-k">${esc(L(FX.UI.d[dir]))}</span><span class="d-go-t">${esc(L(it.title))}</span></a>`;
    return `<nav class="d-nav" aria-label="${esc(L(FX.UI.index))}">${link(p, "prev")}${link(q, "next")}</nav>`;
  }

  // body items are paragraphs, or "diagram" for the Work OS diagram at that point in the flow
  const part = (b, k) => (b === "diagram"
    ? `<figure class="d-diagram reveal">${FX.osdiag.html()}</figure>`
    : b === "stack"
      ? `<figure class="d-diagram reveal">${FX.stackdiag.html()}</figure>`
      : `<p class="d-p${k === 0 ? " d-lead" : ""} reveal">${fmt(L(b))}</p>`);

  FX.detailView = (it) => {
    const i = FX.ITEMS.indexOf(it), D = FX.DETAIL[it.id] || {};
    const meta = [it.meta ? fmt(L(it.meta)) : "", `<span class="st">${esc(L(it.st))}</span>`].filter(Boolean).join("<i aria-hidden=\"true\"></i>");
    const repo = D.link ? `<a class="more d-repo" href="${esc(D.link)}" target="_blank" rel="noopener">${esc(L(FX.UI.d.repo))}<i aria-hidden="true"></i></a>` : "";
    return `<header class="d-head">` +
      `<p class="d-count" aria-hidden="true"><b>${pad(i + 1)}</b> / ${pad(FX.ITEMS.length)}</p>` +
      `<h2 id="d-title" class="d-title">${esc(L(it.title))}</h2>` +
      `<p class="d-meta">${meta}</p></header>` +
      `<div class="d-body">${(D.body || []).map(part).join("")}${repo}</div>` + nav(i);
  };
})(window.FX);
