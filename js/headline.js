// Kinetic headline: letters rise in (CSS), then scatter a little around the cursor and spring back.
// Spring: stiffness 180, damping 12, unit mass, integrated in fixed 1/120 s substeps so it is framerate independent.
((FX) => {
  const K = 180, C = 12, R = 160, PUSH = 26;
  let chars = [], st = [], rest = [], visible = true;

  function mount() {
    const el = FX.$("#h1 .split");
    if (!el) return;
    chars = FX.split(el, true).units;
    // the entrance is a CSS rise on `translate` (staggered by --ci); the spring below owns `transform` for the cursor push
    for (let i = 0; i < chars.length; i += 1) chars[i].style.setProperty("--ci", i);
    st = chars.map(() => ({ x: 0, y: 0, r: 0, vx: 0, vy: 0, vr: 0 }));
    measure();
    if (FX.RM.matches) return;
    for (let i = 0; i < chars.length; i += 1) write(i);
    if (!mount.io) {
      mount.io = FX.watch(FX.$(".hero"), (v) => { visible = v; });
      FX.tick.add(step);
    }
  }

  // rest centers in page coordinates; offsetLeft/Top ignore transforms, so measuring mid-animation is safe
  function measure() {
    const el = FX.$("#h1 .split");
    if (!el) return;
    const b = el.getBoundingClientRect();
    const ox = b.left + scrollX, oy = b.top + scrollY;
    rest = chars.map((c) => ({ x: ox + c.offsetLeft + c.offsetWidth / 2, y: oy + c.offsetTop + c.offsetHeight / 2 }));
  }

  function write(i) {
    const s = st[i], c = chars[i];
    c.style.transform = `translate3d(${s.x.toFixed(2)}px,${s.y.toFixed(2)}px,0) rotate(${s.r.toFixed(2)}deg)`;
    c.style.setProperty("--g", Math.min(1, (Math.abs(s.x) + Math.abs(s.y)) / 36).toFixed(3));
  }

  function step(dt) {
    if (!visible || !chars.length || !chars[0].isConnected) return;
    const P = FX.pointer;
    const on = P.active && performance.now() - P.at < 1500;
    const px = P.x + scrollX, py = P.y + scrollY;
    const n = Math.max(1, Math.ceil(dt * 120)), h = dt / n;
    for (let i = 0; i < chars.length; i += 1) {
      const s = st[i];
      let tx = 0, ty = 0, tr = 0;
      if (on && rest[i]) {
        const dx = rest[i].x - px, dy = rest[i].y - py, d = Math.hypot(dx, dy);
        if (d < R && d > 0.001) {
          const f = (1 - d / R) ** 2;
          tx = dx / d * f * PUSH; ty = dy / d * f * PUSH; tr = f * 12 * Math.sign(dx);
        }
      }
      const moving = Math.abs(s.x - tx) + Math.abs(s.y - ty) + Math.abs(s.r - tr) + Math.abs(s.vx) + Math.abs(s.vy) + Math.abs(s.vr) > 0.02;
      if (!moving) continue;
      for (let k = 0; k < n; k += 1) {
        s.vx += (K * (tx - s.x) - C * s.vx) * h; s.x += s.vx * h;
        s.vy += (K * (ty - s.y) - C * s.vy) * h; s.y += s.vy * h;
        s.vr += (K * (tr - s.r) - C * s.vr) * h; s.r += s.vr * h;
      }
      write(i);
    }
  }

  FX.headline = { mount, measure };
})(window.FX);
