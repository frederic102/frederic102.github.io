// Case reenactments: small mock UIs with fake data that step through what the thing actually does.
// One stage per case. step(stage, k) sets data-step=k and cumulative classes r1..rk; CSS does the motion.
// Markup is rendered at the last step, so without scripts or with reduced motion the end state is shown.
((FX) => {
  const { esc } = FX;
  const L = (t) => t[FX.lang];
  const LOCK = `<svg class="lock" viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 7V5a3.5 3.5 0 0 1 7 0v2M3.5 7h9v7h-9z"/></svg>`;

  function workos() {
    const R = FX.RE.workos, O = FX.OS;
    const bubbles = R.chat.map((m, i) =>
      `<div class="bub b${i}"><b>${m.who}</b><span>${m.parts.map((p) => (p.hl ? `<mark>${esc(L(p))}</mark>` : esc(L(p)))).join("")}</span></div>`).join("");
    const items =
      `<div class="item it-task"><i class="mono">${esc(L(R.task))}</i><span>${esc(L(R.taskText))}</span><em class="mono">${esc(L(R.due))}</em></div>` +
      `<div class="item it-appr"><i class="mono">${esc(L(R.appr))}</i><span>${esc(L(R.apprText))}</span>` +
      `<em class="ok"><b class="ok-a">${esc(L(R.approve))}</b><b class="ok-b">${esc(L(R.approved))}</b></em></div>` +
      `<div class="item it-rec"><i class="mono">${esc(L(R.record))}</i><span>${esc(L(R.recordText))}</span></div>`;
    const cls = (i) => [R.lit.includes(i) ? "lit" : "", R.orgB.includes(i) ? "ob" : ""].join(" ").trim();
    const apps = O.run.map((t, i) => `<li class="${cls(i)}">${esc(L(t))}</li>`).join("") +
      `<li class="pmo ${cls(O.run.length)}">${esc(L(R.pmo))}</li>` +
      `<li class="plus mono">${esc(L(R.plus))}</li>`;
    const orgs = `<p class="os-org mono">${R.orgs.map((t, i) => `<span class="o${i}">${esc(L(t))}</span>`).join("")}</p>`;
    const sealed = O.sealed.map((t, i) => `<li class="sl s${i}">${LOCK}<span>${esc(L(t))}</span></li>`).join("");
    return `<div class="os-chat"><p class="re-k mono">${esc(L(O.flow[0]))}</p>${bubbles}</div>` +
      `<div class="os-core">${orgs}<p class="core-pill">${esc(L(O.core))}</p><div class="os-items">${items}</div>` +
      `<ul class="os-apps">${apps}</ul><p class="os-agents mono">${esc(L(R.agents))}</p></div>` +
      `<ul class="os-sealed" aria-label="${esc(L(O.ui.sealed))}">${sealed}</ul>`;
  }
  // the call recorder: its main list (status pill, search, day groups, rows) and its AI detail cards, inside the site's phone frame
  function recorder() {
    const R = FX.RE.recorder, S = FX.UI.sum;
    const row = (r, cls) => `<li class="${cls}"><i class="av a${r.c}">${r.init}</i><span class="rt"><b>${esc(r.who)}</b>` +
      `<small>${esc(L(r.dir))}  ·  ${esc(L(r.len))}</small></span><span class="rr"><small>${r.at}</small>` +
      `<em>${esc(L(R.analyzed))}</em></span></li>`;
    const card = (h, body) => `<div class="pr-card"><p class="pr-h">${esc(L(h))}</p>${body}</div>`;
    const list = `<div class="scr pr-list" data-on="0,1,2"><div class="pr-head"><b>${esc(L(R.title))}</b><span class="pill"><i></i>${esc(L(R.ready))}</span></div>` +
      `<p class="pr-search">${esc(L(R.search))}</p><p class="pr-day nw">${esc(L(R.today))}</p><ul class="pr-rows">${row(R.rows[0], "nw")}</ul>` +
      `<p class="pr-day">${esc(L(R.yesterday))}</p><ul class="pr-rows">${row(R.rows[1], "")}${row(R.rows[2], "done")}</ul></div>`;
    const detail = `<div class="scr pr-detail" data-on="3"><div class="pr-dh"><i class="back"></i><span><b>${esc(R.rows[0].who)}</b>` +
      `<small>${esc(L(R.rows[0].dir))}  ·  ${esc(L(R.rows[0].len))}</small></span></div>` +
      card(R.summary, `<p class="pr-t">${S.map((s) => esc(L(s))).join(". ")}.</p>`) +
      card(R.todos, `<p class="pr-todo"><em>${esc(L(R.them))}</em><span>${esc(L(R.todo))}<small>${esc(L(R.due))}</small></span></p>`) +
      card(R.schedule, `<p class="pr-t">${esc(L(R.when))}</p>`) + card(R.money, `<p class="pr-t">${esc(L(R.amount))}</p>`) +
      `<p class="pr-card pr-tr">${esc(L(R.transcript))}<i></i></p></div>`;
    return `<div class="dev-phone"><div class="dev-screen p-rec"><div class="sbar"><span>14:12</span><b><span class="chg"></span><i></i></b></div>` +
      `<div class="pr-body">${list}${detail}</div></div></div>`;
  }

  function festival() {
    const R = FX.RE.festival;
    const reqs = R.reqs.map((q, i) => `<li class="rq q${i}"><i class="mono">${esc(L(q.from))}</i><span>${esc(L(q.text))}</span></li>`).join("");
    const hit = new Set(R.reqs.map((q) => `${q.row}-${q.col}`));
    const head = `<tr>${R.cols.map((c, i) => `<th class="c${i} mono">${esc(L(c))}</th>`).join("")}</tr>`;
    const rows = R.guests.map((g, r) => `<tr><td class="c0">${esc(L(g))}</td>` +
      R.cells[r].map((c, j) => `<td class="c${j + 1}${hit.has(`${r}-${j + 1}`) ? " hit" : ""}"><span>${esc(L(c))}</span></td>`).join("") + `</tr>`).join("");
    return `<ul class="fv-reqs">${reqs}</ul>` +
      `<div class="fv-sys"><p class="fv-h"><span>${esc(L(R.title))}</span><span class="mono dim">${esc(L(R.count))}</span></p>` +
      `<table><thead>${head}</thead><tbody>${rows}</tbody></table><p class="fv-team mono">${esc(L(R.team))}</p></div>`;
  }

  const BUILD = { workos, recorder, festival };
  const STEPS = {
    workos: () => [...FX.OS.flow, FX.RE.workos.fitTitle].map((t, i) => [t, FX.RE.workos.steps[i]]),
    recorder: () => FX.RE.recorder.steps.map((t) => [null, t]),
    festival: () => FX.RE.festival.steps.map((t) => [null, t]),
  };

  const has = (id) => !!BUILD[id];
  const count = (id) => STEPS[id]().length;
  const stage = (id) => {
    const n = count(id);
    const cls = Array.from({ length: n - 1 }, (_, i) => `r${i + 1}`).join(" ");
    return FX.screensAt(`<div class="re re-${id} ${cls}" data-re="${id}" data-steps="${n}" data-step="${n - 1}">${BUILD[id]()}</div>`, n - 1);
  };
  // the step list that narrates the stage; the current step is marked
  const rail = (id) => `<ol class="re-rail" data-rail="${id}">${STEPS[id]().map(([t, d], i) =>
    `<li class="${i === count(id) - 1 ? "on" : ""}"><span class="mono">${String(i + 1).padStart(2, "0")}</span>` +
    `<p>${t ? `<b>${esc(L(t))}</b>` : ""}${esc(L(d))}</p></li>`).join("")}</ol>`;

  function step(el, k) {
    if (+el.dataset.step === k) return;
    el.dataset.step = k;
    for (let j = 1; j < +el.dataset.steps; j += 1) el.classList.toggle(`r${j}`, k >= j);
    FX.showScreens(el, k);
    const pad = (v) => String(v).padStart(2, "0");
    const n = el.closest(".case-plate")?.querySelector(".plate-n");
    if (n) n.textContent = `${pad(k + 1)} / ${pad(el.dataset.steps)}`;
    const r = document.querySelector(`[data-rail="${el.dataset.re}"]`);
    if (r) for (const [i, li] of [...r.children].entries()) li.classList.toggle("on", i === k);
  }

  FX.reenact = { has, stage, rail, step, count };
})(window.FX);
