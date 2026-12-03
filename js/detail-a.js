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
      T(`So the company's work is being rebuilt as one AI-based OS. Everything lands in one core, so there is only ever one version. The direction is that conversation becomes the input: people keep talking the way they already do, and AI pulls tasks, approvals and records out of the chat and its context, step by step. People confirm and approve.`,
        `그래서 회사 업무 전체를 하나의 AI 기반 OS로 다시 짜고 있습니다. 모든 것이 하나의 코어에 쌓이니 버전이 갈라질 틈이 없습니다. 방향은 대화가 곧 입력이 되는 것입니다. 평소처럼 대화하면 AI가 맥락에서 일감, 결재, 기록을 뽑아내도록 하나씩 넓혀 가고 있고, 확인과 승인은 사람이 합니다.`),
      T(`All in one, on that core: projects, HR and reviews, labor, contracts, assets, messenger, the company overview, e-approval, finance, accounting and closing. The PMO runs on conversation and context, not status fields. Any kind of work plugs in, and the set of apps is composed to fit the organisation.`,
        `그 코어 위에 올인원으로. 프로젝트, 인사·평가, 노무, 계약, 자산, 메신저, 경영 현황, 전자결재, 재무, 회계, 결산. PMO도 상태를 적어 넣는 도구가 아니라 대화와 맥락으로 돌아갑니다. 어떤 업무든 붙일 수 있고, 앱 구성은 조직에 맞게 짭니다.`),
      "diagram",
      T(`Since June 2026, evaluations run only through the system.`,
        `2026년 6월부터 평가는 이 시스템으로만 진행됩니다.`),
      T(`The company's books moved onto it too. An approved expense becomes a draft journal entry, and depreciation and closing run through to the balance sheet and the income statement. It was checked line by line against the existing accounting program and the payroll records.`,
        `회사 회계 장부도 이 위로 옮겼습니다. 결재가 끝난 비용이 전표 초안으로 이어지고, 감가상각과 결산을 거쳐 재무상태표와 손익계산서까지 나옵니다. 기존 회계 프로그램과 급여 데이터에 하나하나 대조해 검증했습니다.`),
      T(`It was built on four principles: keep the way people already work, let every member use it freely inside clear boundaries, aim at the productivity of the whole team rather than one person, and apply the minimum security everywhere. I did not build everything myself; members build their own tools and pages and publish them inside the company, so the material never leaves it.`,
        `원칙은 넷이었습니다. 기존 업무 방식은 최대한 그대로 두고, 구성원 모두가 정해진 경계 안에서 마음껏 쓰게 하고, 한 사람이 아니라 팀 전체의 생산성을 올리고, 최소한의 보안은 빠짐없이 적용하는 것. 모든 걸 제가 만드는 것이 아니라, 구성원이 직접 만든 도구와 페이지도 회사 안에서 올리고 쓰니 자료가 밖으로 나가지 않습니다.`),
      "stack",
      T(`Records and conversations build up as company knowledge, and the layer that lets anyone ask it in natural language, with the source attached, is being widened step by step. One login opens every internal service, and leaving the company closes them all.`,
        `기록과 대화는 회사의 지식으로 쌓이고, 누구나 자연어로 묻고 출처가 붙은 답을 받을 수 있도록 지식층을 넓혀 가고 있습니다. 로그인 하나로 모든 사내 서비스를 쓰고, 퇴사 처리하면 접근이 자동으로 막힙니다.`),
      T(`Alongside it, a company-wide CLI is being filled in, command by command, so that every task in the company can be done in natural language.`,
        `여기에 더해, 회사의 모든 업무를 자연어로 처리할 수 있도록 사내 통합 CLI를 촘촘하게 구성하고 있습니다.`),
      T(`The next step is already in development: one window for every employee, where a request in natural language is carried out across all the services by the company's AI, with that person's permissions.`,
        `지금은 이것들을 하나로 묶는 통합 개발을 진행하고 있습니다. 직원은 창 하나에서 자연어로 요청하고, 회사 AI가 요청한 사람의 권한으로 모든 서비스를 대신 처리하는 구조입니다.`),
      T(`Planned, built and run, end to end. Today every employee runs reviews on it, each team manages its assets and staffing on it, and leadership uses its dashboard for the weekly report.`,
        `기획부터 구축, 운영까지. 지금은 전 임직원이 평가를, 각 부서가 자산과 투입률을, 경영진이 주간 보고 대시보드를 이 위에서 씁니다.`),
    ],
  };

  FX.DETAIL.books = {
    body: [
      T(`In management planning I ran the budget and the management reports, and the data sat in spreadsheets and in people's memory. Just gathering it took a day.`,
        `경영기획에서 예산 편성과 경영 보고를 맡으면서, 데이터가 엑셀과 개인 기억에 흩어져 취합에만 하루씩 걸리는 문제를 당사자로 겪었습니다.`),
      T(`So I took on moving the company's books onto its own system. An approved expense becomes a draft journal entry, and depreciation and closing run through to the balance sheet and the income statement.`,
        `그래서 회사 장부를 사내 시스템으로 옮기는 일을 맡았습니다. 결재가 끝난 비용이 전표 초안으로 이어지고, 감가상각과 결산을 거쳐 재무상태표와 손익계산서까지 나옵니다.`),
      T(`It was checked line by line against the existing accounting program and the payroll records.`,
        `기존 회계 프로그램과 급여 데이터에 하나하나 대조해 검증했습니다.`),
      T(`Alongside it I ran the board and shareholder meetings and reviewed every company contract with our lawyers, so I could see where each number comes from and where it goes.`,
        `이사회와 주주총회 간사, 전사 계약 검토를 함께 맡으며, 숫자가 어디서 나와 어디로 가는지를 처음부터 끝까지 봤습니다.`),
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
