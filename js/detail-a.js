// Detail copy, part 1: Work OS, the call recorder, Festival. Each detail is one flowing piece (body paragraphs, no section labels).
// Work OS: structure only; the sealed parts stay sealed. "diagram" marks where the Work OS diagram sits in the flow.
window.FX = window.FX || {};
((FX) => {
  const T = (en, ko) => ({ en, ko });
  FX.DETAIL = FX.DETAIL || {};

  FX.DETAIL.workos = {
    body: [
      T(`Everyone on a different version of the file. Every team talking from inside its own silo. Work scattered across chat, spreadsheets, email and a pile of SaaS tools, the same thing typed out again and again.`,
        `각자 다른 버전의 파일. 팀마다 사일로에 갇힌 소통. 일은 메신저, 엑셀, 메일, 온갖 SaaS에 흩어져 있었고, 같은 내용을 몇 번씩 옮겨 적어야 했습니다.`),
      T(`So the company's work became one AI-based OS. Conversation is the input: people talk the way they already do, and AI pulls tasks, approvals and records out of the chat and its context. Everything lands in one core, so there is only ever one version. People confirm and approve.`,
        `그래서 회사 업무 전체를 하나의 AI 기반 OS로 다시 짰습니다. 대화가 곧 입력입니다. 평소처럼 대화하면 AI가 대화와 맥락에서 일감, 결재, 기록을 뽑아냅니다. 모든 것이 하나의 코어에 쌓이니 버전이 갈라질 틈이 없습니다. 확인과 승인은 사람이 합니다.`),
      T(`All in one, on that core: projects, HR and reviews, labor, contracts, assets, messenger, the company overview, e-approval, finance, accounting and closing. The PMO runs on conversation and context, not status fields. Any kind of work plugs in, and the set of apps is composed to fit the organisation.`,
        `그 코어 위에 올인원으로. 프로젝트, 인사·평가, 노무, 계약, 자산, 메신저, 경영 현황, 전자결재, 재무, 회계, 결산. PMO도 상태를 적어 넣는 도구가 아니라 대화와 맥락으로 돌아갑니다. 어떤 업무든 붙일 수 있고, 앱 구성은 조직에 맞게 짭니다.`),
      "diagram",
      T(`Evaluation data now takes 90% less time to collect and clean. Since June 2026, evaluations run only through the system.`,
        `평가 데이터 수집·정제 시간은 90% 줄었습니다. 2026년 6월부터 평가는 이 시스템으로만 진행됩니다.`),
      T(`Planned, built and run, end to end. Rolled out step by step, and still being refined and extended.`,
        `기획부터 구축, 운영까지. 차근차근 도입한 뒤, 서비스를 고도화하고 영역을 넓혀 가고 있습니다.`),
    ],
  };

  // pre-release: overview only, no mechanism detail (owner 2026-11-27)
  FX.DETAIL.recorder = {
    body: [
      T(`On stock Android, calls are recorded automatically only for numbers you designate, or for numbers it has never seen. Everything else slips through, and the call you need later is usually the one that wasn't kept.`,
        `순정 안드로이드에서는 지정한 번호나 아예 모르는 번호만 자동으로 통화가 녹음됩니다. 나머지는 그대로 흘러가고, 나중에 꼭 필요한 통화는 대개 남아 있지 않습니다.`),
      T(`Now every call is recorded, without rooting. Incoming or outgoing, saved contact or not, both voices.`,
        `이제 루팅 없이 모든 통화가 녹음됩니다. 수신이든 발신이든, 연락처에 있든 없든, 양쪽 목소리 모두.`),
      T(`Calls sit in one list by date. Search by name or number, play one back, share it, or export a batch.`,
        `통화는 날짜별 목록 하나에 모입니다. 이름이나 번호로 찾고, 다시 듣고, 공유하고, 한꺼번에 내보냅니다.`),
      T(`Each call can become a short summary, with the to-dos, promises, schedules and amounts pulled out. A call is about as private as data gets, so the text stays on the phone.`,
        `통화마다 짧은 요약을 만들고, 할 일, 약속, 일정, 금액을 따로 뽑아 둡니다. 통화만큼 사적인 데이터는 없어서, 텍스트는 폰 밖으로 나가지 않습니다.`),
    ],
  };

  FX.DETAIL.festival = {
    body: [
      T(`More than 450 international guests every year. Hotel bookings, check-in changes and endless requests from directors, distributors, agencies and overseas partners, all at once. Nobody saw the whole picture, and the result depended on who picked it up.`,
        `해마다 해외 게스트 450명 이상. 호텔 예약, 체크인 변경, 끝없는 요청이 감독, 배급사, 기관, 해외 파트너 쪽에서 한꺼번에 쏟아졌습니다. 전체를 보는 사람이 없었고, 같은 일도 누가 맡느냐에 따라 결과가 달라졌습니다.`),
      T(`In 2023, Eventival came in, a SaaS built for film festivals. Guest details, flights, hotels, schedules and on-site information moved into one system, each flow reset to the order the team actually worked in.`,
        `2023년, 영화제 전문 SaaS인 Eventival을 들였습니다. 게스트 정보, 항공, 숙박, 일정, 현장 안내를 한 시스템으로 모으고, 흐름은 팀이 실제로 일하는 순서에 맞춰 하나씩 다시 짰습니다.`),
      T(`Most of the effort went into getting the team to work in it. Guest operations ran this way until July 2024.`,
        `도입보다 정착에 훨씬 많은 공을 들였습니다. 2024년 7월까지 이 방식으로 운영했습니다.`),
      T(`That lesson went straight into the Work OS: adopting a tool and getting people to use it are different problems.`,
        `도입과 정착은 다른 문제라는 것. 이 순서를 그대로 업무 OS로 가져갔습니다.`),
    ],
  };
})(window.FX);
