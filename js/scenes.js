// Lenis smooth scroll wired to GSAP ScrollTrigger, the three pinned case scenes, card scroll scenes and reveals.
((FX) => {
  let lenis = null, mm = null, io = null, mv = 0, vel = 0;
  const G = () => window.gsap;
  const ok = () => !!(window.gsap && window.ScrollTrigger);

  function init() {
    if (!ok()) return;
    const gsap = G(), ST = window.ScrollTrigger;
    gsap.registerPlugin(ST);
    if (window.Lenis && !FX.RM.matches) {
      lenis = new window.Lenis({ lerp: 0.1, smoothWheel: true });
      lenis.on("scroll", ST.update);
      lenis.on("scroll", (l) => { vel = l.velocity || 0; });
      gsap.ticker.add((t) => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    }
    // marquee skew follows scroll velocity, eased back to zero
    if (!FX.RM.matches) {
      FX.tick.add((dt) => {
        vel *= 0.9;
        mv = FX.lerp(mv, FX.clamp(vel / 30, -1, 1), FX.damp(0.1, dt));
        if (Math.abs(mv) > 0.001 || mv !== 0) document.documentElement.style.setProperty("--mv", mv.toFixed(3));
      });
    }
  }

  // A case's reenactment steps with scroll: progress maps to a whole step (never a half-built frame), CSS animates between.
  // Desktop pins the scene for about half a screen per step; mobile steps while the stage crosses the viewport.
  function caseScene(el, desk) {
    const re = el.querySelector("[data-re]");
    if (!re) return;
    const n = +re.dataset.steps, pin = el.querySelector(".case-pin");
    const usePin = desk && pin.offsetHeight <= innerHeight;
    const set = (s) => FX.reenact.step(re, Math.min(n - 1, Math.floor(s.progress * n)));
    window.ScrollTrigger.create({
      trigger: usePin ? el : re, invalidateOnRefresh: true,
      start: usePin ? "top top" : "top 80%",
      end: usePin ? `+=${n * 50}%` : "bottom 35%",
      pin: usePin ? pin : false, anticipatePin: 1,
      onUpdate: set, onRefresh: set,
    });
  }

  // one rail drawn across the fields crossed; stops light up as it reaches them (--jp 0..1, default 1 in CSS)
  function journeyScene() {
    const j = FX.$("[data-journey]");
    if (!j) return;
    const set = (s) => j.style.setProperty("--jp", s.progress.toFixed(3));
    window.ScrollTrigger.create({ trigger: j, start: "top 80%", end: "bottom 45%", scrub: 0.6, onUpdate: set, onRefresh: set });
  }

  function build() {
    if (!ok()) { reveals(); return; }
    mm = G().matchMedia();
    mm.add({
      desk: "(min-width: 820px) and (prefers-reduced-motion: no-preference)",
      mob: "(max-width: 819.98px) and (prefers-reduced-motion: no-preference)",
      still: "(prefers-reduced-motion: reduce)",
    }, (ctx) => {
      const { desk, still } = ctx.conditions;
      // reduced motion: reenactments stay on their rendered end state
      if (!still) for (const el of FX.$$("#page [data-case]")) caseScene(el, desk);
      if (!still) journeyScene();
    });
    reveals();
  }

  function revert() { if (mm) { mm.revert(); mm = null; } }

  // section reveal masks; IntersectionObserver so a GSAP failure can never leave content hidden
  function reveals() {
    if (io) io.disconnect();
    if (FX.RM.matches) return;
    io = new IntersectionObserver((es) => {
      for (const e of es) if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }, { rootMargin: "0px 0px -8% 0px" });
    for (const el of FX.$$(".reveal:not(.in)")) io.observe(el);
  }

  function refresh() {
    if (ok()) window.ScrollTrigger.refresh();
  }

  FX.scroll = {
    init, build, revert, refresh,
    stop: () => lenis?.stop(), start: () => lenis?.start(),
    top: () => (lenis ? lenis.scrollTo(0) : scrollTo({ top: 0, behavior: FX.RM.matches ? "auto" : "smooth" })),
  };
})(window.FX);
