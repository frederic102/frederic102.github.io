// Boot. Each effect is isolated: if one throws, the content and the other effects still work.
((FX) => {
  const root = document.documentElement;
  // run FX[mod][fn] if that module loaded; a missing or throwing module never takes the page down
  const safe = (mod, fn) => { try { FX[mod]?.[fn]?.(); } catch (e) { console.warn(e); } };
  const qLang = new URLSearchParams(location.search).get("lang");
  FX.lang = (qLang === "ko" || qLang === "en") ? qLang : (FX.store("fx-lang") === "ko" ? "ko" : "en");

  function setLang(l) {
    safe("scroll", "revert");
    FX.lang = l; FX.store("fx-lang", l); root.lang = l;
    for (const b of FX.$$("[data-lang]")) b.setAttribute("aria-pressed", String(b.dataset.lang === l));
    FX.render();
    safe("headline", "mount");
    safe("cardRe", "mount");
    safe("scroll", "build");
    safe("detail", "refresh");
  }

  // the system setting decides until the visitor toggles; only a toggle is remembered
  const SYS = matchMedia("(prefers-color-scheme: light)");
  function setTheme(t, remember) {
    root.dataset.theme = t;
    if (remember) FX.store("fx-theme", t);
    FX.$("#theme").setAttribute("aria-pressed", String(t === "dark"));
    FX.colorsDirty();
    safe("field", "recolor");
  }
  SYS.addEventListener("change", () => { if (!FX.store("fx-theme")) setTheme(SYS.matches ? "light" : "dark"); });

  // header gets a backing once the page moves; live Seoul time in the header
  const onScroll = () => root.classList.toggle("scrolled", scrollY > 40);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  const clock = FX.$("#clock");
  const fmtTime = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Seoul", hour12: false });
  const tickClock = () => { if (clock) clock.textContent = `${fmtTime.format(new Date())} KST`; };
  tickClock(); setInterval(tickClock, 15000);

  document.addEventListener("click", (e) => {
    const o = e.target.closest("[data-open]");
    if (o) { FX.pushed = true; location.hash = o.dataset.open; return; }
    const l = e.target.closest("[data-lang]");
    if (l && l.dataset.lang !== FX.lang) setLang(l.dataset.lang);
    if (e.target.closest("#theme")) setTheme(root.dataset.theme === "dark" ? "light" : "dark", true);
    if (e.target.closest("[data-top]")) { e.preventDefault(); FX.scroll.top(); }
  });

  const saved = FX.store("fx-theme");
  setTheme(saved === "light" || saved === "dark" ? saved : SYS.matches ? "light" : "dark");
  safe("scroll", "init");
  setLang(FX.lang);
  safe("field", "init");
  safe("detail", "init");
  root.classList.add("fx");

  const relayout = () => { safe("headline", "measure"); safe("scroll", "refresh"); };
  document.fonts?.ready.then(relayout);
  addEventListener("resize", () => { clearTimeout(relayout.t); relayout.t = setTimeout(relayout, 160); });
})(window.FX);
