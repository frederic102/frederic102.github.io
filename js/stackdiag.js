// Company system, layered view: entry points down to the shared core, with the guardrails that run through every layer.
// No service names, no implementation detail (owner 2026-12-02 / 2026-12-04): roles and flow only.
((FX) => {
  const T = (en, ko) => ({ en, ko });
  const L = (t) => t[FX.lang];
  const { esc } = FX;

  FX.STACK = {
    cap: T("How the company system fits together", "회사 시스템 전체 구성"),
    layers: [
      { k: T("Entry", "입구"), t: T("The messenger, the web and a company-wide CLI", "쓰던 메신저, 웹, 사내 통합 CLI"), tag: T("CLI in progress", "CLI 구성 중"),
        d: T("People come in the way they already work. The CLI is being filled in, command by command, so every task can be done in natural language.",
             "구성원은 지금 일하던 방식 그대로 들어옵니다. 사내 통합 CLI는 모든 업무를 자연어로 처리할 수 있도록 촘촘하게 채워 가고 있습니다.") },
      { k: T("Company AI", "회사 AI"), t: T("A request in natural language, carried out with that person's permissions", "자연어 요청을, 요청한 사람의 권한으로 처리"),
        d: T("Integration in progress: one window, every service behind it.", "통합 개발 중: 창 하나, 그 뒤에 모든 서비스."), tag: T("In development", "통합 개발 중") },
      { k: T("Services", "서비스"), chips: [T("HR, reviews, payroll", "인사·평가·급여"), T("Assets, contracts, projects", "자산·계약·프로젝트"), T("Accounting, closing", "회계·결산"),
        T("Company dashboard", "전사 관제"), T("Internal pages, tool market", "사내 게시·도구 마켓"), T("Idea pitches", "아이디어 공모"),
        T("Field archive", "현장 기록"), T("Trends, business leads", "트렌드·사업 기회 분석")],
        d: T("Nine and more running. Members build their own tools and pages too, and publish them inside the company.", "9개 이상 운영 중. 구성원이 만든 도구와 페이지도 회사 안에서 올리고 씁니다.") },
      { k: T("Knowledge", "지식"), t: T("Every record and conversation, gathered as company knowledge", "모든 기록과 대화가 모이는 회사 지식"),
        d: T("Being widened so anyone can ask it in natural language and get an answer with its source.", "자연어로 묻고 출처가 붙은 답을 받을 수 있도록 넓혀 가는 중."), tag: T("Expanding", "확장 중") },
      { k: T("Core", "코어"), t: T("People, assets, money, work: one source each", "사람·자산·돈·일, 사실마다 기준은 하나"), core: true,
        d: T("If one fact has two answers, it is a defect.", "같은 사실에 답이 둘이면 결함으로 봅니다.") },
    ],
    rail: { k: T("Guardrails, through every layer", "모든 층을 지나는 가드레일"), items: [
      T("Employment record → one login → each app decides permissions", "재직 정보 → 로그인 하나 → 앱마다 권한 판정"),
      T("Leaving the company closes every door", "퇴사 처리 즉시 모든 접근 차단"),
      T("Company material stays inside the company", "회사 자료는 회사 안에"),
      T("Delete, share outside, change permissions: confirmed first", "삭제·외부 공유·권한 변경은 확인 단계"),
      T("Every action leaves a record", "모든 처리에 기록")] },
    rules: { k: T("Principles", "원칙"), items: [
      T("Keep the way people already work", "기존 업무 방식은 최대한 그대로"),
      T("Free use, inside clear boundaries", "정해진 경계 안에서 마음껏"),
      T("Productivity of the whole team, not one person", "한 사람이 아니라 팀 전체의 생산성"),
      T("Minimum security, applied everywhere", "최소한의 보안은 빠짐없이")] },
  };

  function html() {
    const S = FX.STACK;
    const layer = (y) => `<div class="sd-l${y.core ? " sd-core" : ""}"><p class="sd-k">${esc(L(y.k))}${y.tag ? `<span class="sd-tag">${esc(L(y.tag))}</span>` : ""}</p>` +
      `<div class="sd-b">${y.t ? `<p class="sd-t">${esc(L(y.t))}</p>` : ""}` +
      `${y.chips ? `<ul class="sd-chips">${y.chips.map((c) => `<li>${esc(L(c))}</li>`).join("")}</ul>` : ""}` +
      `<p class="sd-d">${esc(L(y.d))}</p></div></div>`;
    const list = (b, cls) => `<div class="${cls}"><p class="sd-k">${esc(L(b.k))}</p><ul>${b.items.map((i) => `<li>${esc(L(i))}</li>`).join("")}</ul></div>`;
    return `<div class="sd"><p class="osd-cap">${esc(L(S.cap))}</p><div class="sd-grid"><div class="sd-stack">` +
      S.layers.map(layer).join(`<i class="sd-arrow" aria-hidden="true"></i>`) + `</div>${list(S.rail, "sd-rail")}</div>${list(S.rules, "sd-rules")}</div>`;
  }

  FX.stackdiag = { html };
})(window.FX);
