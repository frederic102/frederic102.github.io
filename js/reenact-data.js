// Reenactment copy: step captions are facts from detail-a.js / intake; everything inside the mock UIs is fake example data.
window.FX = window.FX || {};
((FX) => {
  const T = (en, ko) => ({ en, ko });
  const H = (en, ko) => ({ en, ko, hl: true }); // the words AI picks up from the chat

  FX.RE = {
    example: T("Example data", "예시 데이터"),

    // Work OS: step titles are FX.OS.flow; the lines under them restate detail-a.js / intake section 1
    workos: {
      steps: [
        T("People talk the way they already do. Nobody fills in forms.", "평소처럼 대화합니다. 칸을 채우지 않습니다."),
        T("AI pulls tasks, approvals and records out of the chat and its context.", "AI가 대화와 맥락에서 일감, 결재, 기록을 뽑습니다."),
        T("It lands in one core with every app on top, all in one, from projects to finance, closing and labor. Agents carry work between apps.",
          "하나의 코어에 쌓이고 모든 앱이 그 위에 올인원으로 있습니다. 프로젝트부터 재무, 결산, 노무까지. 에이전트가 앱 사이로 일을 잇습니다."),
        T("A person confirms or approves what AI pulled out.", "AI가 뽑은 것을 사람이 확인하고 승인합니다."),
        T("Any kind of work plugs onto the same core, and the set of apps is put together to fit each organisation.",
          "어떤 업무 형태든 같은 코어에 붙이고, 앱 구성은 조직에 맞게 짭니다."),
      ],
      fitTitle: T("Composed to fit the organisation", "조직에 맞게 구성"),
      orgs: [T("Organisation A", "조직 A"), T("Organisation B", "조직 B")],
      plus: T("+ any kind of work", "+ 어떤 업무든"),
      // a second organisation's composition, from the same domain list (indices into FX.OS.run; 11 = PMO tile)
      orgB: [0, 11, 4, 6, 7, 1],
      record: T("Record", "기록"), recordText: T("Budget agreed for the venue", "장소 예산 합의"),
      agents: T("Agents carry work between apps", "에이전트가 앱 사이로 일을 이음"),
      pmo: T("PMO, run from conversation and context", "PMO, 대화와 맥락으로 운영"),
      chat: [
        { who: "Mina", parts: [T("Can we close the ", ""), H("venue contract", "금요일"), T(" by ", "까지 "), H("Friday", "장소 계약"), T("?", " 마무리할 수 있을까요?")] },
        { who: "Joon", parts: [H("Budget", "예산"), T(" is fine on my side. It just needs ", "은 문제없어요. "), H("sign-off", "승인"), T(".", "만 나면 돼요.")] },
      ],
      task: T("Task", "할 일"), taskText: T("Close the venue contract", "장소 계약 마무리"), due: T("Fri", "금"),
      appr: T("Approval", "결재"), apprText: T("Venue contract", "장소 계약"),
      approve: T("Approve", "승인"), approved: T("Approved by Mina", "Mina 승인 완료"),
      // which apps an item about a contract, its sign-off and its budget touches (indices into FX.OS.run)
      lit: [0, 2, 6, 7],
    },

    // the call recorder's real screens (labels from its strings), app name replaced by a plain title
    recorder: {
      steps: [
        T("Ready to record every call.", "모든 통화 녹음 대기 중."),
        T("A finished call shows up in the list.", "끝난 통화가 목록에 쌓입니다."),
        T("It gets summed up.", "통화를 정리합니다."),
        T("A short summary and the to-dos.", "짧은 요약과 할 일."),
      ],
      title: T("Calls", "통화"), ready: T("Ready to record", "녹음 대기 중"), search: T("Search by name or number", "이름이나 번호로 검색"),
      today: T("Today", "오늘"), yesterday: T("Yesterday", "어제"), analyzed: T("Analyzed", "분석됨"),
      rows: [
        { who: "010-0000-1234", dir: T("↙ Incoming", "↙ 수신"), len: T("42 min 10 s", "42분 10초"), at: "14:12", init: "#", c: 0 },
        { who: "Kim", dir: T("↗ Outgoing", "↗ 발신"), len: T("3 min 2 s", "3분 2초"), at: "18:03", init: "K", c: 1 },
        { who: "010-0000-9012", dir: T("↙ Incoming", "↙ 수신"), len: T("11 min 47 s", "11분 47초"), at: "09:21", init: "#", c: 2, done: true },
      ],
      summary: T("Summary", "요약"), todos: T("To-dos", "할 일"), schedule: T("Schedule", "일정"), money: T("Money", "금액"),
      them: T("Them", "상대가"), todo: T("Send the revised file", "수정 파일 보내기"), due: T("Due Fri", "금요일까지"),
      when: T("Pickup, Thursday", "목요일 픽업"), amount: T("Budget as agreed", "합의한 예산 그대로"),
      transcript: T("Transcript · 214 lines", "전사 · 214줄"),
    },

    festival: {
      steps: [
        T("Requests arrive from every side: directors, distributors, agencies, partners.", "감독, 배급사, 기관, 해외 파트너 쪽에서 요청이 산발적으로 들어옵니다."),
        T("Each one lands in the same guest record.", "하나씩 같은 게스트 기록으로 들어갑니다."),
        T("Flights, hotels, schedules and on-site info, one system the whole team works from.", "항공, 숙박, 일정, 현장 안내를 팀 전체가 한 시스템에서 봅니다."),
      ],
      reqs: [
        { from: T("Director, email", "감독, 메일"), text: T("Arriving a day early", "하루 일찍 도착"), row: 0, col: 1 },
        { from: T("Distributor, messenger", "배급사, 메신저"), text: T("Two more rooms", "방 2개 추가"), row: 1, col: 2 },
        { from: T("Agency, phone", "기관, 전화"), text: T("Screening time moved", "상영 일정 변경"), row: 2, col: 3 },
        { from: T("Partner, email", "해외 파트너, 메일"), text: T("Needs a car at the venue", "현장 차량 요청"), row: 3, col: 4 },
      ],
      cols: [T("Guest", "게스트"), T("Flight", "항공"), T("Hotel", "숙박"), T("Schedule", "일정"), T("On-site", "현장")],
      guests: [T("Guest A, director", "게스트 A, 감독"), T("Guest B, distributor", "게스트 B, 배급사"), T("Guest C, agency", "게스트 C, 기관"), T("Guest D, partner", "게스트 D, 파트너")],
      // per guest: flight, hotel, schedule, on-site; the cell each request changes is reqs[i].row / .col
      cells: [
        [T("Sun 09:40", "일 09:40"), T("Hotel 1, 3 nights", "호텔 1, 3박"), T("Opening", "개막"), T("Pickup", "픽업")],
        [T("Tue 14:05", "화 14:05"), T("Hotel 2, +2 rooms", "호텔 2, 방 +2"), T("Market", "마켓"), T("Badge", "배지")],
        [T("Wed 11:20", "수 11:20"), T("Hotel 1", "호텔 1"), T("Screening 21:00", "상영 21:00"), T("Q&A", "GV")],
        [T("Thu 08:15", "목 08:15"), T("Hotel 3", "호텔 3"), T("Panel", "패널"), T("Car at venue", "현장 차량")],
      ],
      title: T("Guest system", "게스트 시스템"), team: T("Same view for the whole team", "팀 전체가 같은 화면"),
      count: T("450+ guests a year", "해마다 450명 넘게"),
    },
  };
})(window.FX);
