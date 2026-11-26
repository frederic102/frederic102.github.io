// List-to-detail overlay, routed by hash, with a View Transition title morph where supported.
((FX) => {
  const { $ } = FX;
  const L = (t) => t[FX.lang];
  let openId = null, lastFocus = null, io = null;
  FX.pushed = false;

  // sections reveal as the overlay scrolls; the Work OS diagram assembles once it is in view
  function observe() {
    if (io) io.disconnect();
    const els = FX.$$("#d-body .reveal");
    if (FX.RM.matches || !("IntersectionObserver" in window)) { for (const el of els) el.classList.add("in"); return; }
    io = new IntersectionObserver((es) => {
      for (const e of es) {
        if (!e.isIntersecting) continue;
        e.target.classList.add("in"); io.unobserve(e.target);
        if (e.target.classList.contains("d-diagram")) FX.osdiag.play(e.target.querySelector("[data-osd]"));
      }
    }, { root: $("#detail"), rootMargin: "0px 0px -10% 0px" });
    for (const el of els) io.observe(el);
  }
  function fill(it) {
    $("#d-body").innerHTML = FX.detailView(it);
    $("#detail").dataset.item = it.id;
    observe();
  }
  function show(it, animate) {
    const run = () => {
      openId = it.id; lastFocus = document.activeElement;
      fill(it);
      $("#detail").hidden = false; $("#detail").scrollTop = 0;
      document.body.classList.add("lock"); $("#page").inert = true;
      FX.scroll.stop();
      $("#d-close").focus({ preventScroll: true });
      document.title = `${L(it.title)} | Frédéric W. Kim`;
    };
    transition(run, animate ? $(`[data-t="${it.id}"]`) : null, () => $("#d-title"));
  }
  function hide(animate) {
    const id = openId;
    const run = () => {
      openId = null; FX.pushed = false;
      $("#detail").hidden = true; document.body.classList.remove("lock"); $("#page").inert = false;
      FX.scroll.start();
      document.title = "Frédéric W. Kim";
      if (lastFocus?.isConnected) lastFocus.focus({ preventScroll: true });
    };
    transition(run, animate ? $("#d-title") : null, () => $(`[data-t="${id}"]`));
  }
  // the same view-transition-name sits on the old title, then on the new one; instant swap when unsupported
  function transition(update, from, to) {
    if (!document.startViewTransition || FX.RM.matches || !from) { update(); return; }
    const named = [from];
    from.style.viewTransitionName = "ttl";
    document.startViewTransition(() => {
      from.style.viewTransitionName = "";
      update();
      const t = to();
      if (t) { t.style.viewTransitionName = "ttl"; named.push(t); }
    }).finished.finally(() => { for (const n of named) n.style.viewTransitionName = ""; }).catch(() => {});
  }
  function route(animate) {
    const it = FX.ITEMS.find((x) => x.id === location.hash.slice(1));
    if (it && openId !== it.id) { if (openId) hide(false); show(it, animate); }
    else if (!it && openId) hide(animate);
  }
  function close() {
    if (!openId) return;
    if (FX.pushed) { history.back(); return; }
    history.replaceState(null, "", location.pathname + location.search);
    route(true);
  }
  function init() {
    $("#d-close").addEventListener("click", close);
    // prev/next swaps the item in place: the hash is replaced, so Close and Back still return to the page
    $("#detail").addEventListener("click", (e) => {
      const a = e.target.closest("[data-nav]");
      if (!a) return;
      e.preventDefault();
      const pushed = FX.pushed;
      history.replaceState(null, "", `#${a.dataset.nav}`);
      route(false);
      FX.pushed = pushed;
    });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
    addEventListener("hashchange", () => route(true));
    route(false);
  }

  FX.detail = { init, refresh: () => { if (openId) fill(FX.ITEMS.find((x) => x.id === openId)); } };
})(window.FX);
