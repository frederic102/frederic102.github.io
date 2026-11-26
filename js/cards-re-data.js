// Card reenactments: step captions (facts from detail-b.js) and the fake data shown inside each recreated app screen.
// In-app labels are the apps' own wording; the photo app's UI exists only in Korean and the capture app's only in English.
window.FX = window.FX || {};
((FX) => {
  const T = (en, ko) => ({ en, ko });

  FX.CRE = {
    photos: {
      steps: [
        T("Take a photo.", "사진을 찍습니다."),
        T("It shows up in the gallery.", "갤러리에 바로 들어옵니다."),
        T("It backs up to my own server.", "내 서버로 백업됩니다."),
      ],
    },
    mida: {
      steps: [
        T("Paste a link and press Download.", "링크를 붙이고 Download를 누릅니다."), // MiDa is public: unchanged
        T("It downloads, and only marks it Done once the file checks out.", "받고 나서, 파일이 제대로일 때만 Done으로 표시합니다."),
        T("Or pull just the audio out of a recording.", "녹화에서 음성만 뽑을 수도 있습니다."),
      ],
    },
    assistant: {
      steps: [
        T("Pick the AI to work with.", "함께 일할 AI를 고릅니다."),
        T("Ask in one window.", "창 하나에서 묻습니다."),
        T("Get the whole answer.", "답을 끝까지 받습니다."),
      ],
      newChat: T("New chat", "새 대화"), search: T("Search sessions...", "세션 검색..."),
      recent: [T("Trip plan", "여행 일정"), T("Weekly notes", "주간 메모"), T("Email draft", "메일 초안")],
      models: T("Search models", "모델 검색"),
      fast: T("Fast · runs well on this PC", "Fast · runs well on this PC"), cloud: T("Cloud · runs on a server", "Cloud · runs on a server"),
      ask: T("Plan three days in a new city", "새 도시에서 3일 일정 짜 줘"),
      a1: T("Day 1: old town on foot, lunch at the market.", "1일차: 구시가지 걷기, 시장에서 점심."),
      a2: T("Day 2: museum in the morning,", "2일차: 오전엔 박물관,"),
      a3: T(" river walk at sunset. Day 3: a short day trip, back by six.", " 해 질 녘엔 강변 산책. 3일차: 가까운 근교 다녀오기."),
      composer: T("Message...", "메시지 보내기..."),
    },
    saves: {
      steps: [
        T("Things I save land in one place.", "저장한 것들이 한곳에 모입니다."),
        T("See what I've been into lately.", "요즘 내 관심사가 보입니다."),
        T("Look back over a longer stretch.", "더 긴 기간으로 돌아봅니다."),
      ],
      items: [
        { kind: "link", title: "Slow travel, one city at a time", meta: "Link · Nov 27" },
        { kind: "shot", title: "Screenshot: colour palette", meta: "Screenshot · Nov 27" },
        { kind: "post", title: "Home cafe setups worth copying", meta: "Threads · Nov 26" },
      ],
      week: { n: "23", cmp: "8 more than last week", topics: [["Travel", 9], ["Home cafe", 6], ["Design tools", 4]] },
      quarter: { n: "148", cmp: "31 more than last quarter", topics: [["Travel", 41], ["Design tools", 33], ["Home cafe", 22]] },
    },
  };
})(window.FX);
