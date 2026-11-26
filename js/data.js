// Copy source of truth: docs/intake-2026-11-22.md (owner's own answers). Repo facts come from each repo's README/CHANGELOG/docs.
// No company name anywhere: "at work" / "회사에서" only. Main page = two lines per item; depth lives in detail-*.js.
window.FX = window.FX || {};
((FX) => {
  const T = (en, ko) => ({ en, ko });

  FX.UI = {
    city: T("Seoul", "서울"),
    foot: T("Frédéric W. Kim · Seoul", "Frédéric W. Kim · 서울"),
    h1: T(`I fix the things most people have learned to put up with.`, `남들이 그러려니 하고 넘기는 불편을, 저는 해결합니다.`),
    sub: T(
      `I rebuilt my company's whole workflow as one AI-based operating system, and I changed how my own phone handles call recording and photo backup. All of it is in daily use now.`,
      `회사 업무 전체를 하나의 AI 기반 OS로 새로 짰고, 제 폰의 통화 녹음과 사진 백업도 제 방식으로 바꿨습니다. 전부 지금 매일 쓰입니다.`),
    journey: T("Ground covered", "건너온 현장"),
    index: T("Index", "목록"),
    cases: T(`Things I didn't put up with`, `그냥 넘기지 않은 것들`),
    also: T("Also made", "그 밖에 만든 것"),
    close: T("Close", "닫기"),
    more: T("Read more", "자세히"),
    theme: T("Dark mode", "다크 모드"),
    wlabel: T("Call recording, 42 min (example)", "통화 녹음 42분 (예시)"),
    wbtn: T("Summarize this example call", "예시 통화를 요약하기"),
    whint: T("Click or drag across the call to collapse it. Example text only.", "통화 위를 클릭하거나 끌어서 접어 보세요. 예시 문구입니다."),
    sum: [
      T("Pickup moved to Thursday", "픽업이 목요일로 바뀜"),
      T("Budget stays at the agreed number", "예산은 합의한 금액 그대로"),
      T("Revised file due Friday", "수정 파일은 금요일까지"),
    ],
    hint: T("Move across the surface", "표면 위를 움직여 보세요"),
    // detail overlay section labels
    d: {
      why: T("Why it bugged me", "왜 불편했나"),
      how: T("How I got around it", "어떻게 풀었나"),
      not: T("What I chose not to do", "일부러 안 한 것"),
      carry: T("What I carried over", "가져온 시야"),
      now: T("Now", "지금"),
      next: T("Next", "다음"),
      prev: T("Previous", "이전"),
      repo: T("Source on GitHub", "GitHub에서 소스 보기"),
    },
  };

  // x = friction line (big, struck through on scroll), y = the fix (small, assembles)
  FX.ITEMS = [
    { id: "workos", kind: "case", name: T("Work OS", "업무 OS"), title: T("Work OS", "업무 OS"), meta: T("At work", "회사에서"),
      s: T("Every team on its own file version.", "팀마다 다른 버전의 파일."), st: T("90% less eval data work", "평가 데이터 시간 90% 단축"),
      x: T(`Everyone on a different version of the file, every team talking from inside its own silo.`,
           `각자 다른 버전의 파일, 사일로에 갇힌 소통.`),
      y: T(`I rebuilt the company's work as one AI-based OS, from planning through running it.`,
           `회사 업무 전체를 하나의 AI 기반 OS로. 기획부터 운영까지.`) },
    // products not yet public go by a plain description instead of their name (owner 2026-11-27); MiDa keeps its name
    { id: "recorder", kind: "case", name: T("Call recorder", "통화 녹음 앱"), title: T("Call recorder", "통화 녹음 앱"), meta: T("Android", "안드로이드"),
      s: T("Stock call recording is boxed in.", "제한투성이 기본 통화 녹음."), st: T("Pre-release", "공개 준비 중"),
      x: T(`Call recording on Android is boxed in, and it tells the other person.`,
           `안드로이드 통화 녹음은 제한투성이에, 상대에게 안내까지.`),
      y: T(`An app that records my calls and sums them up for me.`,
           `통화를 녹음하고 요약까지 해 주는 앱.`) },
    { id: "festival", kind: "case", name: T("Festival", "영화제"), title: T("Film festival guests", "영화제 해외 게스트"), meta: T("2023 to 2024", "2023~2024"),
      s: T("Coordination scattered everywhere.", "산발적인 조율."), st: T("until 2024.07", "2024.07까지"),
      x: T(`Coordination scattered everywhere, and the outcome depended on who picked it up.`,
           `사람마다 결과가 달라지던, 산발적인 조율.`),
      y: T(`Adopting a tool and actually using it are different problems. I worked on the second one.`,
           `도입과 실제 사용은 다른 문제라서, 쓰게 만드는 데 공을 들였습니다.`) },
    { id: "photos", kind: "card", name: T("Photo backup app", "사진 백업 앱"), title: T("Photo backup app", "사진 백업 앱"),
      s: T("Photos on someone else's cloud.", "남의 클라우드에 있는 사진."), st: T("Pre-release", "공개 준비 중"),
      x: T(`Subscription fees, accounts locked for no reason, a phone camera on a leash.`,
           `구독료, 이유 없이 막히는 계정, 족쇄 찬 카메라.`),
      y: T(`Keeps my photos on my own server instead of someone else's cloud.`,
           `사진을 남의 클라우드가 아니라 내 서버에 둡니다.`) },
    { id: "mida", kind: "card", name: T("MiDa", "MiDa"), title: T("MiDa", "MiDa"),
      s: T("A new downloader hunt every time.", "매번 새로 찾던 다운로더."), st: T("public, v2.4.0", "공개, v2.4.0"),
      x: T(`Every time I needed a video, a fresh hunt for a downloader.`,
           `필요할 때마다 다운로더를 새로 찾아야 하는 구조.`),
      y: T(`Download, shrink, and pull just the audio out of a recording, in one app.`,
           `받고, 줄이고, 녹화에서 음성만 뽑는 것까지 앱 하나로.`) },
    { id: "assistant", kind: "card", name: T("AI desktop app", "AI 데스크톱 앱"), title: T("AI desktop app", "AI 데스크톱 앱"),
      s: T("AI stalls mid-answer.", "도중에 끊기는 AI 답변."), st: T("Pre-release", "공개 준비 중"),
      x: T(`Answers that cut out, a stack of AI subscriptions, tools built for developers.`,
           `끊기는 답, 여러 개의 AI 구독, 개발자용 도구.`),
      y: T(`One desktop window for getting work done with AI, without the developer setup.`,
           `개발자 설정 없이 AI와 일하는 데스크톱 창 하나.`) },
    { id: "saves", kind: "card", name: T("Capture collector", "캡처 모음 앱"), title: T("Capture collector", "캡처 모음 앱"),
      s: T(`"Where did I see that?"`, `"그거 어디서 봤더라."`), st: T("Pre-release", "공개 준비 중"),
      x: T(`"Wait, where did I see that?"`, `"그거 어디서 봤더라."`),
      y: T(`Brings the things I save everywhere back into one place.`,
           `여기저기 저장한 것을 한곳으로 다시 모아 줍니다.`) },
  ];

  // Connection section under the hero: the fields crossed, joined by one line. Names only, no titles, no years.
  FX.JOURNEY = {
    line: T(`I've watched work come apart in very different rooms.`, `서로 전혀 다른 현장에서, 일이 끊기는 자리를 봐 왔습니다.`),
    stops: [
      { t: T("Festival programming", "영화제 프로그램"), k: T("Film", "영화") },
      { t: T("International guests", "해외 게스트 운영"), k: T("Film", "영화") },
      { t: T("XR exhibitions", "XR 전시"), k: T("Exhibition", "전시") },
      { t: T("Business and management planning", "사업기획·경영기획"), k: T("Company", "회사") },
      { t: T("People and HR", "인사"), k: T("Company", "회사") },
      { t: T("Products I built", "만든 제품들"), k: T("Mine", "개인") },
    ],
    close: T(
      `At the festival it was coordination that slipped between people. At work it was files and conversations. On my own phone it was tools that wouldn't let me do what I needed. Each time I found the break and stayed on it until things actually ran. These days I join those breaks with AI. The cases below are that, over and over.`,
      `영화제에서는 조율이 사람 사이에서 흩어졌고, 회사에서는 파일과 대화가 끊겼고, 제 폰에서는 도구가 길을 막았습니다. 그때마다 끊기는 자리를 찾아 실제로 굴러갈 때까지 붙잡았고, 요즘은 그 자리를 AI로 잇습니다. 아래 사례들이 그 반복입니다.`),
  };

  // Work OS architecture diagram labels. Sealed boxes carry a title only, by the owner's choice.
  FX.OS = {
    flow: [T("Conversation", "대화"), T("AI reads context", "AI가 맥락을 읽음"), T("One shared core", "하나의 코어"), T("People confirm", "사람이 확인·승인")],
    core: T("One shared core", "하나의 코어"),
    pmo: T("PMO, run from conversation and context", "PMO, 대화와 맥락으로 운영"),
    run: [T("Projects", "프로젝트"), T("HR & reviews", "인사·평가"), T("Contracts", "계약"), T("Assets", "자산"), T("Messenger", "메신저"), T("Company overview", "경영 현황"),
      T("E-approval", "전자결재"), T("Finance", "재무"), T("Accounting", "회계"), T("Closing", "결산"), T("Labor", "노무")],
    sealed: [T("How tasks are extracted", "일감을 뽑는 방식"), T("Agent roles & workflow", "에이전트 역할과 워크플로"), T("Permissions & approval rules", "권한과 승인 규칙")],
    ui: { title: T("How the Work OS fits together", "업무 OS 구조"), teaser: T("One core, every app on top of it", "하나의 코어, 그 위의 앱들"),
      running: T("Running", "운영 중"),
      sealed: T("Sealed on purpose", "일부러 닫아 둔 부분"), flow: T("Flow", "흐름") },
  };
})(window.FX);
