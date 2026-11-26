// Card reenactments: each product's real screen, recreated in HTML/CSS inside the site's shared device frames (devices.css),
// stepping through what it does while the card is on screen. Rendered at the last step (reduced motion, no script); pauses offscreen.
((FX) => {
  const { esc } = FX;
  const L = (t) => t[FX.lang];
  const STEP_MS = 2100;
  const WIN = `<span class="wc"><i class="mn"></i><i class="mx"></i><i class="cl"></i></span>`;
  const phone = (cls, inner) => `<div class="dev-phone"><div class="dev-screen ${cls}"><div class="sbar"><span>14:12</span><b><i></i></b></div>${inner}</div></div>`;

  // photo backup app: Korean-only camera and gallery (labels from its layouts)
  const photos = () => phone("p-tv",
    `<div class="scr tv-cam" data-on="0"><p class="tv-top"><span class="bk"></span><span>플래시 끔</span><span>타이머 끔</span><span>4:3</span></p>` +
    `<div class="tv-view"><i class="h1"></i><i class="h2"></i><span class="tv-hint">후면 카메라 · 촬영하면 자동 동기화</span><i class="tv-flash"></i></div>` +
    `<p class="tv-zoom"><span>0.5</span><span class="on">1</span><span>2</span><span>4</span><span>10</span><small>1.0×</small></p>` +
    `<p class="tv-mode"><span class="on">사진</span><span>동영상</span><span>스캔</span></p>` +
    `<p class="tv-shoot"><i class="flip"></i><i class="sh"></i><i class="sp"></i></p></div>` +
    `<div class="scr tv-gal" data-on="1,2"><p class="tv-bar"><b>사진</b><small>1,285</small><span class="ic"><i></i><i></i></span></p>` +
    `<p class="tv-day">2026년 11월 27일</p><ul class="tv-grid"><li class="g0 new"><i class="tv-off"></i></li>` +
    `<li class="g1"></li><li class="g2"></li></ul><p class="tv-day">2026년 11월 26일</p><ul class="tv-grid">` +
    `<li class="g3"></li><li class="g4"></li><li class="g5"></li><li class="g1"></li><li class="g2"></li><li class="g4"></li></ul>` +
    `<p class="tv-snack">서버에 백업됨</p><p class="tv-nav"><span class="on"><i></i>사진</span><span><i></i>추억</span><span><i></i>앨범</span></p></div>`);

  // MiDa: desktop window, sidebar + Download and Extract Audio screens (labels from its Flutter UI, English only)
  const nav = ["Download", "Compress", "Extract Audio", "Subscriptions"];
  const mida = () => `<div class="dev-win p-md"><div class="dev-bar md-title"><i class="md-logo"></i>MiDa${WIN}</div>` +
    `<div class="dev-screen"><ul class="md-nav">${nav.map((n, i) => `<li class="n${i}"><i></i>${n}</li>`).join("")}<li class="set"><i></i>Settings</li></ul>` +
    `<div class="md-main"><div class="scr" data-on="0,1"><p class="md-h">Download</p>` +
    `<div class="md-card"><p class="md-k">Links</p><p class="md-in">https://video.example/watch?v=demo<i class="caret"></i></p>` +
    `<p class="md-ok">1 link ready</p></div><p class="md-seg"><span class="on">Video (MP4)</span><span>Audio (MP3)</span></p>` +
    `<p class="md-btn">Download</p><div class="md-card md-q"><p class="md-k">Queue <span>Clear finished</span></p>` +
    `<div class="md-row"><i></i><span><b>demo video</b><small class="st"><em class="a">Downloading</em><em class="b">Done</em></small></span>` +
    `<span class="md-bar"><b></b></span></div></div></div>` +
    `<div class="scr" data-on="2"><p class="md-h">Extract Audio</p><div class="md-card"><p class="md-k">Select Video File</p>` +
    `<p class="md-file"><i></i>meeting.mp4</p></div><div class="md-card"><p class="md-k">Output Format</p><p class="md-v">MP3 (320kbps)</p>` +
    `<p class="md-sub">High quality MP3 audio extraction</p></div><div class="md-card md-done"><span class="md-chip">Done</span>` +
    `<span>Extraction Complete</span><span class="md-link">Open Folder</span></div></div></div></div></div>`;

  // AI desktop app: the app's window look (theme and layout from its UI), stepping through four features with generic model labels
  function assistant() {
    const C = FX.CRE.assistant;
    const side = `<div class="cu-side"><p class="cu-new">+ ${esc(L(C.newChat))}</p><p class="cu-search">${esc(L(C.search))}</p>` +
      `<p class="cu-cap">RECENT</p>${C.recent.map((t, i) => `<p class="cu-sess${i === 0 ? " on" : ""}"><i></i>${esc(L(t))}</p>`).join("")}</div>`;
    const multi = `<div class="scr cu-multi" data-on="0"><p class="cu-user">${esc(L(C.ask))}</p><div class="cu-cols">` +
      C.answers.map((a, i) => `<div class="cu-col"><p class="cu-mlab"><i></i>Model ${"ABC"[i]}</p><p>${esc(L(a))}</p></div>`).join("") + `</div></div>`;
    const panel = (title, rows) => `<div class="cu-panel"><p class="cu-ph">${esc(L(title))}</p>${rows}</div>`;
    const presets = `<div class="scr" data-on="1">${panel(C.presets, C.presetList.map(([t, m], i) =>
      `<p class="cu-row${i === 0 ? " on" : ""}"><span>${esc(L(t))}</span><em>Model ${m}</em></p>`).join(""))}</div>`;
    const per = `<div class="scr" data-on="2">${panel(C.perTitle, C.per.map(([t, m]) =>
      `<p class="cu-row"><span>${esc(L(t))}</span><em class="sel">${m}</em></p>`).join(""))}</div>`;
    const cli = `<div class="scr" data-on="3">${panel(C.cliTitle, C.cli.map((t) =>
      `<p class="cu-row"><span>${esc(L(t))}<small>${esc(L(C.cliNote))}</small></span><em class="ok">${esc(L(C.connected))}</em></p>`).join("") +
      `<p class="cu-badge">${esc(L(C.noNew))}</p>`)}</div>`;
    return `<div class="dev-win p-cu"><div class="dev-bar cu-title"><i class="cu-tog"></i>` +
      `<span class="cu-chip"><i></i><em>Model A</em></span>${WIN}</div>` +
      `<div class="dev-screen">${side}<div class="cu-main">${multi}${presets}${per}${cli}<p class="cu-comp">${esc(L(C.composer))}<i></i></p></div></div></div>`;
  }

  // capture app: Captures list and the You tab (labels from its Flutter UI, English only)
  function saves() {
    const C = FX.CRE.saves;
    const you = (d, on) => `<div class="cr-you-${on}"><p class="cr-hero"><b>${d.n}</b><small>${d.cmp}</small></p>` +
      d.topics.map(([t, n]) => `<div class="cr-topic"><p><b>${t}</b><span>${n}</span></p><small>Write about this</small></div>`).join("") + `</div>`;
    return phone("p-cr",
      `<div class="scr cr-caps" data-on="0"><p class="cr-bar">Captures</p><ul class="cr-list">` +
      C.items.map((it, i) => `<li class="i${i}"><i class="k-${it.kind}"></i><span><b>${it.title}</b><small>${it.meta}</small></span></li>`).join("") +
      `</ul></div><div class="scr cr-you" data-on="1,2"><p class="cr-bar">You</p>` +
      `<p class="cr-seg"><span>Day</span><span class="w">Week</span><span>Month</span><span class="q">Quarter</span></p>` +
      you(C.week, "w") + you(C.quarter, "q") + `</div>` +
      `<p class="cr-nav"><span class="t-you"><i></i>You</span><span class="t-cap"><i></i>Captures</span><span><i></i>Settings</span></p>`);
  }

  const BUILD = { photos, mida, assistant, saves };

  function stage(id) {
    const C = FX.CRE[id], n = C.steps.length;
    return FX.screensAt(`<div class="stage cre cre-${id}" data-cre="${id}" data-steps="${n}" data-step="${n - 1}">` +
      `<p class="cre-ex mono">${esc(L(FX.RE.example))}</p>` +
      `<div class="cre-ui" aria-hidden="true">${BUILD[id]()}</div>` +
      `<p class="cre-cap mono"><span class="cre-n">${n}/${n}</span><span class="cre-t">${esc(L(C.steps[n - 1]))}</span></p></div>`, n - 1);
  }

  function set(el, k) {
    const C = FX.CRE[el.dataset.cre], n = C.steps.length;
    el.dataset.step = k;
    FX.showScreens(el, k);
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
