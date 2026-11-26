// Detail page copy, part 1: Work OS, reco, Festival. Sources are listed in the build report.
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
    now: T(`Running across the domains above, planned and built end to end.`, `위 영역 전반에서 운영 중입니다. 기획부터 운영까지 제가 만들었습니다.`),
  };

  FX.DETAIL.reco = {
    why: T(
      `When I moved to Android, automatic call recording was the one thing I couldn't live without, and the stock option was boxed in. The built-in dialer only records automatically for unknown or hand-picked numbers, and it announces the recording to the other person. I didn't want to root my phone to get around that.`,
      `안드로이드로 넘어오고 가장 못 참겠던 게 통화 자동녹음이었습니다. 기본 전화 앱은 모르는 번호나 직접 고른 번호만 자동으로 녹음하고, 상대에게 녹음 안내가 나갑니다. 그렇다고 루팅까지 하고 싶지는 않았습니다.`),
    how: [
      T(`Every incoming and outgoing call is recorded automatically, saved contact or not, with both voices.`,
        `수신, 발신 통화를 연락처 저장 여부와 상관없이 전부 자동으로 녹음합니다. 양쪽 목소리가 다 담깁니다.`),
      T(`Setup happens on the phone alone, through a step-by-step wizard that opens the right settings screen for you (Android 12 and up).`,
        `처음 설정은 폰 하나로 끝납니다. 단계별 안내가 필요한 설정 화면을 바로 열어 줍니다 (Android 12 이상).`),
      T(`If the phone reboots or the recorder stops, the app brings it back by itself.`,
        `재부팅되거나 녹음 엔진이 멈추면 앱이 알아서 다시 살립니다.`),
      T(`File names carry the number and the direction. The app lists by date, searches, plays back, shares, exports to zip and shows stats.`,
        `파일 이름에 번호와 수신/발신 방향이 들어갑니다. 날짜별 목록, 검색, 재생, 공유, zip 내보내기, 통계까지 앱에서 됩니다.`),
      T(`Optional AI that runs only on the phone: a transcript, a three-sentence summary, to-dos, promises, appointments and amounts of money. It works while the phone charges.`,
        `원하면 폰 안에서만 도는 AI가 전사, 세 문장 요약, 할 일, 약속, 일정, 금액을 뽑습니다. 충전 중일 때 처리합니다.`),
      T(`English by default, Korean included.`, `영어가 기본이고 한국어를 지원합니다.`),
    ],
    not: [
      T(`No root, no bootloader unlock, no factory reset.`, `루팅, 부트로더 해제, 초기화를 요구하지 않습니다.`),
      T(`No server and no cloud for the AI. A call is about as private as data gets, so the text stays on the phone.`,
        `AI에 서버도 클라우드도 쓰지 않습니다. 통화만큼 사적인 데이터가 없어서, 통화 텍스트는 폰 밖으로 나가지 않습니다.`),
      T(`No Play Store.`, `Play 스토어에는 올리지 않습니다.`),
    ],
    now: T(`Two-sided recording is verified on one device. The on-device summary has run on real calls, and its end-to-end check isn't finished yet.`,
      `양쪽 녹음은 기기 1대에서 검증했습니다. 폰 안 AI 요약은 실제 통화로 돌려 봤고, 처음부터 끝까지 이어지는 점검은 아직 끝나지 않았습니다.`),
    next: T(`An in-app self-test so other phones can be checked and added to the supported list.`,
      `다른 기기도 확인해 지원 목록에 올릴 수 있도록, 앱 안 자가 점검을 붙이는 게 다음입니다.`),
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
