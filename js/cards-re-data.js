// Card reenactment captions (facts from detail-b.js) and fake example data shown inside the mock UIs.
window.FX = window.FX || {};
((FX) => {
  const T = (en, ko) => ({ en, ko });

  FX.CRE = {
    trove: {
      steps: [
        T("The camera opens the ultrawide lens the phone hides.", "카메라가 폰이 숨겨 둔 초광각 렌즈를 엽니다."),
        T("The photo lands in the app's own gallery.", "사진은 앱 자체 갤러리에 들어갑니다."),
        T("On Wi-Fi it backs up to my own server.", "Wi-Fi에서 내 서버로 백업됩니다."),
      ],
      lens: ["0.5x", "1x", "5x"], gallery: T("Gallery", "갤러리"), server: T("My server", "내 서버"), wifi: T("Wi-Fi only", "Wi-Fi만"),
      photos: T("photos", "장"),
    },
    mida: {
      steps: [
        T("Paste a link and it downloads.", "링크를 붙이면 받습니다."),
        T("It checks the video and audio are really there.", "영상과 음성이 실제로 들어 있는지 확인합니다."),
        T("Shrink to a target size, or keep only the audio.", "목표 용량으로 줄이거나, 음성만 뽑습니다."),
      ],
      url: "https://video.example/watch?v=demo", file: "clip.mp4",
      video: T("Video", "영상"), audio: T("Audio", "음성"), ok: T("checked", "확인"),
      shrink: T("clip.mp4 to 25 MB", "clip.mp4, 25MB로"), only: T("meeting.mp4 to audio only (M4A)", "meeting.mp4, 음성만 (M4A)"),
    },
    cue: {
      steps: [
        T("One window, with my own key or a local model.", "창 하나에서, 내 키나 로컬 모델로."),
        T("An answer stalls halfway.", "답이 도중에 멈춥니다."),
        T("Another AI finishes it in the same turn.", "같은 턴 안에서 다른 AI가 끝까지 답합니다."),
      ],
      keys: [T("My key", "내 키"), T("Local model", "로컬 모델")],
      ask: T("Plan three days in a new city", "새 도시에서 3일 일정 짜 줘"),
      stalled: T("stopped", "멈춤"), backup: T("Finished by another AI", "다른 AI가 이어서 완료"),
    },
    crumb: {
      steps: [
        T("It catches what I copy, screenshot or scroll past.", "복사한 것, 캡처, 지나가며 본 글을 모읍니다."),
        T("The You tab groups it into a few themes.", "You 탭이 몇 개의 큰 주제로 묶습니다."),
        T("The Today tab hands back three picks a day.", "Today 탭이 하루 세 개를 골라 돌려줍니다."),
      ],
      kinds: [T("Copied link", "복사한 링크"), T("Screenshot", "스크린샷"), T("Post", "게시물")],
      themes: [[T("Theme A", "주제 A"), 12], [T("Theme B", "주제 B"), 7], [T("Theme C", "주제 C"), 4]],
      you: "You", today: "Today",
    },
  };
})(window.FX);
