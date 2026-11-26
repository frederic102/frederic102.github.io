// Builds every section from FX.UI / FX.ITEMS / FX.JOURNEY for the current language.
((FX) => {
  const { $, $$, esc, fmt } = FX;
  const L = (t) => t[FX.lang];

  // the two lines: friction (plain) and the fix (marked)
  const lines = (it) =>
    `<p class="f">${fmt(L(it.x))}</p>` +
    `<p class="way"><span class="mk">${fmt(L(it.y))}</span></p>`;

  function rows() {
    return FX.ITEMS.map((it, i) =>
      `<li><button type="button" class="row" data-open="${it.id}" data-cursor><span class="num">${String(i + 1).padStart(2, "0")}</span>` +
      `<span class="t" data-t="${it.id}">${esc(L(it.name))}</span><span class="s"><span class="s-in">${fmt(L(it.s))}</span></span>` +
      `<span class="st">${esc(L(it.st))}</span></button></li>`).join("");
  }

  function journey() {
    const J = FX.JOURNEY, n = J.stops.length;
    const stops = J.stops.map((s, i) =>
      `<li class="stop" style="--i:${i}"><span class="stop-dot" aria-hidden="true"></span>` +
      `<span class="stop-k">${esc(L(s.k))}</span><span class="stop-t">${esc(L(s.t))}</span></li>`).join("");
    return `<p class="j-line reveal">${fmt(L(J.line))}</p>` +
      `<div class="j-track" data-journey style="--n:${n}"><span class="j-rail" aria-hidden="true"><i></i></span><ol class="j-stops">${stops}</ol></div>` +
      `<p class="j-close reveal">${fmt(L(J.close))}</p>`;
  }

  const more = (id) =>
    `<button type="button" class="more" data-open="${id}" data-magnetic><span>${esc(L(FX.UI.more))}</span><i aria-hidden="true"></i></button>`;

  // the case's reenactment: a mock UI with fake data, stepped by scroll (reenact.js), plus the step list that narrates it
  function plate(id) {
    if (!FX.reenact?.has(id)) return "";
    return FX.reenact.rail(id) +
      `<figure class="case-plate"><figcaption class="plate-cap mono"><span>${esc(L(FX.RE.example))}</span>` +
      `<span class="plate-n" aria-hidden="true">${String(FX.reenact.count(id)).padStart(2, "0")} / ${String(FX.reenact.count(id)).padStart(2, "0")}</span></figcaption><div class="plate-body">${FX.reenact.stage(id)}</div></figure>`;
  }

  function cases() {
    const list = FX.ITEMS.filter((it) => it.kind === "case"), pad = (n) => String(n).padStart(2, "0");
    return list.map((it, i) =>
      `<article class="case" data-case="${it.id}"><div class="case-pin">` +
      `<header class="case-head"><span class="case-num mono" aria-hidden="true">(${pad(i + 1)}/${pad(list.length)})</span>` +
      `<h3 class="case-title"><button type="button" class="link" data-open="${it.id}">${esc(L(it.title))}</button></h3>` +
      `<p class="case-meta mono"><span>${fmt(L(it.meta))}</span><span class="st">${esc(L(it.st))}</span></p></header>` +
      `<div class="case-lines">${lines(it)}${more(it.id)}</div>${plate(it.id)}` +
      `</div></article>`).join("");
  }

  // each product card: name (or plain description) and status on top, the looping reenactment (cards-re.js), then the lines
  function cards() {
    return FX.ITEMS.filter((it) => it.kind === "card").map((it) => {
      const stage = FX.cardRe?.has(it.id) ? FX.cardRe.stage(it.id) : "";
      return `<article class="card card-${it.id} reveal" data-card="${it.id}">` +
        `<div class="card-top"><h3><button type="button" class="link" data-open="${it.id}">${esc(L(it.title))}</button></h3>` +
        `<span class="st">${esc(L(it.st))}</span></div>${stage}` +
        `<div class="card-body">${lines(it)}${more(it.id)}</div></article>`;
    }).join("");
  }

  // marquee phrases are the short frictions already in the data (placeholders skipped)
  function marquee() {
    const items = FX.ITEMS.filter((it) => !L(it.s).includes("[")).map((it) => `<span class="mq-item">${esc(L(it.s))}</span>`).join("");
    return `<div class="mq-track"><div class="mq-set">${items}</div><div class="mq-set">${items}</div></div>`;
  }

  FX.lines = lines;
  FX.render = () => {
    for (const el of $$("[data-ui]")) { const v = FX.UI[el.dataset.ui]; if (v) el.textContent = L(v); }
    const h1 = L(FX.UI.h1);
    $("#h1").innerHTML = `<span class="sr">${esc(h1)}</span><span class="split" aria-hidden="true">${esc(h1)}</span>`;
    // the hero line may be swapped later; long lines step down a size instead of overflowing
    $("#h1").dataset.len = h1.length > (FX.lang === "ko" ? 30 : 64) ? "long" : "";    $("#theme").setAttribute("aria-label", L(FX.UI.theme));
    $("#journey").innerHTML = journey();
    $("#rows").innerHTML = rows();
    $("#cases").innerHTML = cases();
    $("#cards").innerHTML = cards();
    for (const m of $$(".marquee")) m.innerHTML = marquee();
  };
})(window.FX);
