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
      `Many fields taught me where work breaks. One AI-based OS for my company's entire workflow: planned, built, and run end to end.`,
      `여러 영역을 거치며 일이 끊기는 자리를 봐 왔습니다. 회사 업무 전체를 하나의 AI 기반 OS로. 기획부터 구축, 운영까지.`),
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
    // detail overlay: no section labels, only navigation
    d: {
      next: T("Next", "다음"),
      prev: T("Previous", "이전"),
      repo: T("Source on GitHub", "GitHub에서 소스 보기"),
    },
  };

  // x = friction line, y = the fix (marked)
  FX.ITEMS = [
    { id: "workos", kind: "case", name: T("Work OS", "업무 OS"), title: T("Work OS", "업무 OS"), meta: T("At work", "회사에서"),
      s: T("Every team on its own file version.", "팀마다 다른 버전의 파일."), st: T("In use company-wide", "전사 사용 중"),
      x: T(`Everyone on a different version of the file, every team talking from inside its own silo.`,
           `각자 다른 버전의 파일, 사일로에 갇힌 소통.`),
      y: T(`The company's work, rebuilt as one AI-based OS. Planned, built and run.`,
           `회사 업무 전체를 하나의 AI 기반 OS로. 기획부터 구축, 운영까지.`) },
    { id: "books", kind: "case", name: T("Company books", "회사 장부"), title: T("Company books, in-house", "회사 장부를 사내로"), meta: T("At work", "회사에서"),
      s: T("Numbers gathered by hand.", "손으로 모으던 숫자."), st: T("Checked against the old books", "기존 장부와 대조 검증"),
      x: T(`Budget and reporting data sat in spreadsheets and people's memory. Just gathering it took a day.`,
           `예산과 보고 데이터가 엑셀과 개인 기억에 흩어져, 취합에만 하루씩 걸렸습니다.`),
      y: T(`The books moved onto the company's own system, from an approved expense to the financial statements.`,
           `회사 장부를 사내 시스템으로. 결재된 비용에서 재무제표까지 한 흐름으로.`) },
    // products not yet public go by a plain description instead of their name (owner 2026-11-27); MiDa keeps its name
    { id: "recorder", kind: "case", name: T("Call recorder", "통화 녹음 앱"), title: T("Call recorder", "통화 녹음 앱"), meta: T("Android", "안드로이드"),
      s: T("Stock Android records only some calls.", "일부 통화만 녹음되는 순정 안드로이드."), st: T("Pre-release", "공개 준비 중"),
      x: T(`On stock Android, only designated numbers or completely unknown numbers get recorded.`,
           `순정 안드로이드에서는 지정한 번호나 아예 모르는 번호만 녹음됩니다.`),
      y: T(`Every call recorded, without rooting. Each one lands in one list, summed up with its to-dos.`,
           `루팅 없이 모든 통화를 녹음합니다. 통화는 한 목록에 모이고, 요약과 할 일로 정리됩니다.`) },
    { id: "festival", kind: "case", name: T("Festival", "영화제"), title: T("Film festival guests", "영화제 해외 게스트"), meta: T("2023 to 2024", "2023~2024"),
      s: T("Coordination scattered everywhere.", "산발적인 조율."), st: T("until 2024.07", "2024.07까지"),
      x: T(`Coordination scattered everywhere, and the outcome depended on who picked it up.`,
           `사람마다 결과가 달라지던, 산발적인 조율.`),
      y: T(`Adopting a tool and actually using it are different problems. I worked on the second one.`,
           `도입과 실제 사용은 다른 문제라서, 쓰게 만드는 데 공을 들였습니다.`) },
    { id: "photos", kind: "card", name: T("Photo backup app", "사진 백업 앱"), title: T("Photo backup app", "사진 백업 앱"),
      s: T("Photos tied to a cloud's pricing and rules.", "요금과 규칙에 묶인 클라우드 사진."), st: T("Pre-release", "공개 준비 중"),
      x: T(`With services like Google Photos, you are tied to their pricing, and access can be restricted without warning.`,
           `구글 포토 같은 서비스에선 요금에 묶이고, 언제 접근이 막힐지 모릅니다.`),
      y: T(`My photos on my own server, so pricing and access stay in my hands. And the phone's camera, with its locked capabilities turned on.`,
           `사진은 내 서버에, 요금도 접근도 내가 정합니다. 폰 카메라는 잠겨 있던 기능까지 켜서 제 성능대로.`) },
    { id: "mida", kind: "card", name: T("MiDa", "MiDa"), title: T("MiDa", "MiDa"),
      s: T("A new downloader hunt every time.", "매번 새로 찾던 다운로더."), st: T("public, v2.4.0", "공개, v2.4.0"),
      x: T(`Every time I needed a video, a fresh hunt for a downloader.`,
           `필요할 때마다 다운로더를 새로 찾아야 하는 구조.`),
      y: T(`Download, shrink, and pull just the audio out of a recording, in one app.`,
           `받고, 줄이고, 녹화에서 음성만 뽑는 것까지 앱 하나로.`) },
    { id: "assistant", kind: "card", name: T("AI desktop app", "AI 데스크톱 앱"), title: T("AI desktop app", "AI 데스크톱 앱"),
      s: T("AI tools too complicated to use.", "쓰기엔 너무 복잡한 AI 도구."), st: T("Pre-release", "공개 준비 중"),
      x: T(`AI tools are too complicated for people who don't write code.`,
           `비개발자가 쓰기엔 AI 도구가 너무 복잡합니다.`),
      y: T(`An app I can shape to my own work, and that helps me without the hassle. Several models at once, presets, a model per skill and agent, and the CLI tools I already pay for.`,
           `업무에 맞게 고도화할 수 있는 자유도, 편하게 나를 도와주는 앱. 여러 모델 동시 질문, 프리셋, 스킬·에이전트별 모델, 쓰던 CLI 그대로.`) },
    { id: "saves", kind: "card", name: T("Capture collector", "캡처 모음 앱"), title: T("Capture collector", "캡처 모음 앱"),
      s: T(`"Where did I see that?"`, `"그거 어디서 봤더라."`), st: T("Pre-release", "공개 준비 중"),
      x: T(`"Wait, where did I see that?"`, `"그거 어디서 봤더라."`),
      y: T(`Brings what I save everywhere back into one place, grouped into the themes I've been into lately.`,
           `여기저기 저장한 것을 한곳으로 모으고, 요즘 관심사별로 묶어 보여 줍니다.`) },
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
