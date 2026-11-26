// Shared helpers, pointer state, theme colors and one rAF ticker that sleeps while the tab is hidden.
window.FX = window.FX || {};
((FX) => {
  const RM = matchMedia("(prefers-reduced-motion: reduce)");
  const FINE = matchMedia("(hover: hover) and (pointer: fine)");
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const fmt = (s) => esc(s).replace(/\[[^\]]+\]/g, (m) => `<span class="todo">${m}</span>`);
  const store = (k, v) => {
    try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch { /* storage may be blocked */ }
    return null;
  };
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const smoothstep = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  // framerate-independent smoothing: k is the per-frame factor at 60fps
  const damp = (k, dt) => 1 - (1 - k) ** (dt * 60);
  const rnd = (a, b) => a + Math.random() * (b - a);

  // ticker
  const fns = new Set();
  let raf = 0, last = 0;
  function frame(now) {
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
    last = now;
    fns.forEach((f) => { try { f(dt, now / 1000); } catch (e) { fns.delete(f); console.warn(e); } });
    raf = fns.size && !document.hidden ? requestAnimationFrame(frame) : 0;
  }
  function start() {
    if (raf || document.hidden || !fns.size) return;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  }
  const tick = { add(f) { fns.add(f); start(); }, remove(f) { fns.delete(f); } };
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) { cancelAnimationFrame(raf); raf = 0; } else start();
  });

  function watch(el, cb, margin = "120px") {
    const io = new IntersectionObserver((es) => { for (const e of es) cb(e.isIntersecting); }, { rootMargin: margin });
    io.observe(el);
    return io;
  }

  // pointer in viewport coordinates, shared by every effect
  const pointer = { x: innerWidth / 2, y: innerHeight / 2, active: false, type: "mouse", at: 0 };
  const onPtr = (e) => {
    pointer.x = e.clientX; pointer.y = e.clientY; pointer.active = true;
    pointer.type = e.pointerType || "mouse"; pointer.at = performance.now();
  };
  addEventListener("pointermove", onPtr, { passive: true });
  addEventListener("pointerdown", onPtr, { passive: true });
  document.documentElement.addEventListener("pointerleave", () => { pointer.active = false; });
  // touch keeps reporting while the page scrolls (pointer events cancel on pan)
  addEventListener("touchmove", (e) => {
    const t = e.touches[0];
    if (!t) return;
    pointer.x = t.clientX; pointer.y = t.clientY; pointer.active = true; pointer.type = "touch"; pointer.at = performance.now();
  }, { passive: true });
  addEventListener("touchend", () => { if (pointer.type === "touch") pointer.active = false; }, { passive: true });

  // theme colors read from CSS tokens, cached until the theme changes
  let colors = null;
  const hex = (h) => {
    const s = h.trim().replace("#", "");
    const n = parseInt(s.length === 3 ? s.replace(/./g, "$&$&") : s, 16);
    return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
  };
  function getColors() {
    if (colors) return colors;
    const cs = getComputedStyle(document.documentElement);
    const v = (k) => cs.getPropertyValue(k).trim();
    colors = {
      bg: v("--bg"), ink: v("--ink"), ink3: v("--ink-3"), accent: v("--accent"), signal: v("--signal"), deep: v("--deep"),
      light: document.documentElement.dataset.theme === "light",
    };
    colors.gl = { bg: hex(colors.bg), ink: hex(colors.ink), accent: hex(colors.accent), signal: hex(colors.signal), deep: hex(colors.deep) };
    return colors;
  }

  // Split an element's text into word spans (and char spans). [check] markers stay whole and are not animated.
  function split(el, chars) {
    const units = [], words = [];
    const nodes = [...el.childNodes];
    el.textContent = "";
    nodes.forEach((n) => {
      if (n.nodeType !== 3) { el.append(n); return; }
      n.textContent.split(/(\s+)/).forEach((tok) => {
        if (!tok) return;
        if (/^\s+$/.test(tok)) { el.append(" "); return; }
        const w = document.createElement("span");
        w.className = "w";
        if (chars) {
          [...tok].forEach((c) => {
            const s = document.createElement("span");
            s.className = "c"; s.textContent = c;
            w.append(s); units.push(s);
          });
        } else { w.textContent = tok; units.push(w); }
        words.push(w);
        el.append(w);
      });
    });
    return { units, words };
  }

  // device screens carry data-on="0,2" (the steps they show on); showScreens toggles .on for step k,
  // screensAt marks the same in a markup string so the first render (and reduced motion) shows the right screen
  const onAt = (list, k) => list.split(",").map(Number).includes(k);
  function showScreens(el, k) { for (const s of el.querySelectorAll("[data-on]")) s.classList.toggle("on", onAt(s.dataset.on, k)); }
  const screensAt = (html, k) => html.replace(/class="scr ([^"]*)" data-on="([^"]+)"/g, (m, c, on) => `class="scr ${c}${onAt(on, k) ? " on" : ""}" data-on="${on}"`);

  Object.assign(FX, {
    showScreens, screensAt,
    RM, FINE, $, $$, esc, fmt, store, clamp, lerp, smoothstep, damp, rnd, tick, watch, pointer, split,
    colors: getColors, colorsDirty: () => { colors = null; },
  });
})(window.FX);
