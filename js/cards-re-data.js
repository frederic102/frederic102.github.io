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
        // the four owner-approved features (intake 2026-11-27), nothing about internals
        T("Ask several models at once and see the answers side by side.", "여러 모델에 한 번에 묻고, 답을 나란히 봅니다."),
        T("Save presets and switch between them.", "프리셋을 저장해 두고 바꿔 가며 씁니다."),
        T("Pick a model for each skill and each agent.", "스킬과 에이전트마다 모델을 정합니다."),
        T("Bring in the CLI tools I already use, so my subscriptions keep working.", "쓰던 CLI를 그대로 가져와, 구독도 그대로 씁니다."),
      ],
      newChat: T("New chat", "새 대화"), search: T("Search sessions...", "세션 검색..."),
      recent: [T("Trip plan", "여행 일정"), T("Weekly notes", "주간 메모"), T("Email draft", "메일 초안")],
      ask: T("Plan three days in a new city", "새 도시에서 3일 일정 짜 줘"),
      answers: [T("Day 1 old town, day 2 museum, day 3 a short trip.", "1일 구시가지, 2일 박물관, 3일 근교."),
        T("Start with the market, keep day 3 open.", "시장부터, 3일차는 비워 두기."),
        T("Three themed days: food, art, river.", "음식, 예술, 강변 테마로 3일.")],
      presets: T("Presets", "프리셋"),
      presetList: [[T("Research", "리서치"), "A + B"], [T("Writing", "글쓰기"), "C"], [T("Quick answers", "빠른 답"), "B"]],
      perTitle: T("Models", "모델 설정"),
      per: [[T("Skill: Summarize", "스킬: 요약"), "Model A"], [T("Agent: Researcher", "에이전트: 리서처"), "Model B"], [T("Agent: Writer", "에이전트: 작가"), "Model C"]],
      cliTitle: T("Connected CLI tools", "연결된 CLI 도구"),
      cli: [T("CLI tool 1", "CLI 도구 1"), T("CLI tool 2", "CLI 도구 2")],
      cliNote: T("Uses my existing subscription", "쓰던 구독 그대로"), connected: T("Connected", "연결됨"),
      noNew: T("No new subscription", "새 구독 없음"),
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
