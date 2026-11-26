// Detail page copy, part 1: Work OS, the call recorder, Festival. Sources are listed in the build report.
// Work OS: structure only. Nothing about how data is handled, stored or accessed.
window.FX = window.FX || {};
((FX) => {
  const T = (en, ko) => ({ en, ko });
  FX.DETAIL = FX.DETAIL || {};

  FX.DETAIL.workos = {
    why: T(
      `Everyone worked off their own version of the file, and every team talked from inside its own silo. The work itself was spread over chat, spreadsheets, email and a pile of SaaS tools, so the same thing got typed out again and again. Talking cost real hours, misunderstandings piled up, and effort never landed where it mattered. I wanted to break that structure.`,
      `각자가 서로 다른 버전의 파일을 들고 일했고, 팀마다 사일로에 갇혀 소통했습니다. 일은 메신저, 엑셀, 메일, 각종 SaaS에 흩어져 있어서 같은 내용을 몇 번씩 옮겨 적어야 했습니다. 소통에 시간이 정말 많이 들었고, 불필요한 오해가 쌓였고, 리소스가 정작 중요한 곳에 모이지 못했습니다. 이 구조적 불편을 깨고 싶었습니다.`),
    how: [
      T(`Conversation is the input. Nobody fills in forms; people talk the way they already do, and AI pulls tasks, approvals and records out of that conversation and its context.`,
        `대화가 곧 입력입니다. 사람은 칸을 채우지 않고 평소처럼 대화하고, AI가 그 대화와 맥락에서 일감, 결재, 기록을 뽑아냅니다.`),
      T(`One core. All work data lands in one place, and every app sits on top of it, so there is only ever one version.`,
        `하나의 코어. 업무 데이터는 한곳에 쌓이고 모든 앱이 그 위에서 돌아갑니다. 파일 버전이 갈라질 틈이 없습니다.`),
      T(`People stay in charge. What AI pulls out is shown back to a person, who confirms or approves it.`,
        `결정은 사람이 합니다. AI가 뽑은 것은 사람에게 다시 보여지고, 사람이 확인하고 승인합니다.`),
      T(`All in one: projects, HR including reviews, labor, contracts, assets, messenger, the company overview, e-approval, finance, accounting and closing all sit on that one core.`,
        `올인원입니다. 프로젝트, 인사(평가 포함), 노무, 계약, 자산, 메신저, 경영 현황, 전자결재, 재무, 회계, 결산까지 모두 이 코어 하나 위에 있습니다.`),
      T(`Any kind of work can be plugged onto the core, and the set of apps is composed to fit the organisation.`,
        `어떤 업무 형태든 코어에 붙일 수 있고, 앱 구성은 조직에 맞게 짭니다.`),
      T(`The PMO isn't a tool where people type in status. It is run from conversation and context.`,
        `PMO도 사람이 상태를 적어 넣는 도구로 두지 않았습니다. 대화와 맥락으로 관리되는 구조입니다.`),
      T(`Collecting and cleaning evaluation data takes 90% less time, and since June 2026 evaluations run only through the system.`,
        `평가 데이터 수집·정제 시간은 90% 줄었고, 2026년 6월부터 평가는 이 시스템을 거쳐서만 진행됩니다.`),
    ],
    diagram: true,
    carry: T(
      `From the festival I knew adopting a tool and actually using it are different problems, so I put the same care into getting people to work this way. Changing how people work is never easy. It happened anyway.`,
      `영화제에서 도입과 실제 사용은 다른 문제라는 걸 배웠고, 여기서도 사람들이 실제로 이 방식으로 일하게 만드는 데 같은 공을 들였습니다. 방식을 바꾼다는 건 결코 쉽지 않지만, 해냈습니다.`),
    now: T(`Planned, built, and run end to end. The company's work runs on it every day.`, `기획부터 구축, 운영까지. 회사의 업무가 매일 이 위에서 돌아갑니다.`),
  };

  FX.DETAIL.recorder = {
    // pre-release: overview only, no mechanism detail (owner 2026-11-27)
    why: T(
      `When I moved to Android, automatic call recording was the one thing I couldn't live without, and the built-in option was boxed in.`,
      `안드로이드로 넘어오고 가장 아쉬웠던 게 통화 자동녹음이었는데, 기본 기능은 제한이 많았습니다.`),
    how: [
      T(`Calls are recorded and kept in one list on the phone.`, `통화를 녹음해 폰 안의 목록 하나에 모읍니다.`),
      T(`A call can be summed up into a short summary and to-dos.`, `통화를 짧은 요약과 할 일로 정리할 수 있습니다.`),
    ],
    now: T(`Pre-release. I use it every day.`, `공개 준비 중이고, 매일 씁니다.`),
  };

  FX.DETAIL.festival = {
    why: T(
      `Every year we hosted more than 450 international guests. Hotel bookings, check-in changes and endless smaller requests came in from directors, distributors, agencies and overseas partners, all at once and from every direction. Nobody could ever see the whole picture properly, and the same job came out very differently depending on who handled it. I wanted to end that.`,
      `해마다 해외 게스트를 450명 넘게 맞았습니다. 호텔 예약과 체크인 변경부터 수많은 조율 사항이 감독, 배급사, 기관, 해외 파트너 쪽에서 산발적으로 쏟아졌습니다. 전체를 제대로 파악하기가 늘 어려웠고, 같은 일도 누가 맡느냐에 따라 결과가 크게 달라졌습니다. 이 편차를 깨고 싶었습니다.`),
    how: [
      T(`In 2023 I brought in Eventival, a SaaS built for film festivals.`, `2023년에 영화제 전문 SaaS인 Eventival을 들였습니다.`),
      T(`Guest details, flights, hotels, schedules and on-site information moved into one system.`,
        `게스트 정보, 항공, 숙박, 일정, 현장 안내를 한 시스템에서 관리하게 했습니다.`),
      T(`I reset the flows one by one to match the order the team actually worked in.`,
        `팀이 실제로 일하는 순서에 맞춰 흐름을 하나씩 다시 설정했습니다.`),
      T(`Most of the effort went into getting the team to actually use it once it was in. Changing how a team works is never easy, and we got there.`,
        `공은 도입보다 실사용에 훨씬 많이 들였습니다. 방식을 바꾼다는 건 결코 쉽지 않지만, 해냈습니다.`),
    ],
    carry: T(
      `Adopting a tool and getting people to use it are different problems. I took that order of work straight into the Work OS.`,
      `도입과 실제 사용은 다른 문제라는 것. 회사 업무 OS를 정착시킬 때도 이 순서를 그대로 가져갔습니다.`),
    now: T(`I ran guest operations this way until July 2024.`, `2024년 7월까지 이 방식으로 운영했습니다.`),
  };
})(window.FX);
