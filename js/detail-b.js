// Detail copy, part 2: photo backup app, MiDa, AI desktop app, capture collector. One flowing piece each, no section labels.
// Pre-release products stay nameless and high-level (owner 2026-11-27); counts from the repos are left out on purpose (content-rules 1.11).
window.FX = window.FX || {};
((FX) => {
  const T = (en, ko) => ({ en, ko });
  FX.DETAIL = FX.DETAIL || {};

  FX.DETAIL.photos = {
    body: [
      T(`Photo subscriptions, storage ceilings, accounts locked without a reason given.`,
        `구독료, 용량 제한, 이유 없이 막히는 계정.`),
      T(`A gallery and camera app on the phone, with the whole library on my own server. Backups happen on their own.`,
        `폰에는 갤러리와 카메라 앱, 라이브러리는 통째로 내 서버에. 백업은 알아서 됩니다.`),
    ],
  };

  FX.DETAIL.mida = {
    body: [
      T(`Every time a video was needed, a fresh hunt for a downloader. And screen-recorded meetings where only the audio mattered.`,
        `필요한 영상이 생길 때마다 다운로더를 새로 찾아야 했습니다. 화면 녹화한 회의는 음성만 필요할 때가 많았고요.`),
      T(`MiDa downloads, shrinks and pulls out just the audio, in one app. Its own extractors for the major sites, page analysis for the rest, and capture from my own Chrome or Edge as a last resort.`,
        `받고, 줄이고, 음성만 뽑는 것까지 앱 하나로. 주요 사이트는 자체 추출기로, 나머지는 페이지 분석으로, 그래도 안 되면 내 크롬이나 엣지로 캡처합니다.`),
      T(`Every file is checked: the video and audio streams have to really be there before it counts as done. Audio in MP3, M4A, FLAC, WAV or Opus, two-pass compression to a target size, audio from local videos, subtitles, and picks from a YouTube channel or playlist.`,
        `받은 파일은 확인합니다. 영상과 음성이 실제로 들어 있어야 완료입니다. MP3, M4A, FLAC, WAV, Opus 음원, 목표 용량에 맞춘 2-pass 압축, 내 영상에서 음성 추출, 자막, 유튜브 채널과 재생목록에서 골라 받기까지.`),
      T(`One installer with FFmpeg inside and nothing else to set up, plus a command-line version for scripts. No bot-check solving, no fingerprint faking, no IP rotation, no DRM workarounds: written down and enforced in the code.`,
        `FFmpeg가 들어 있는 설치 파일 하나면 끝이고, 스크립트용 명령줄 버전도 함께 들어 있습니다. 봇 확인 풀기, 브라우저 지문 위장, IP 바꾸기, DRM 우회는 하지 않습니다. 규칙으로 적어 두고 코드로 막았습니다.`),
    ],
    link: "https://github.com/frederic102/mida",
  };

  FX.DETAIL.assistant = {
    body: [
      T(`The AI tools that could really help are too complicated for people who don't write code.`,
        `정말 도움이 될 AI 도구는 비개발자가 쓰기엔 너무 복잡합니다.`),
      T(`An app with the freedom to shape it to your own work, that simply helps. Ask several models at once and see the answers side by side. Keep the setups you use most as presets. Pick a model for each skill and each agent.`,
        `업무에 맞게 고도화할 수 있는 자유도, 편하게 나를 도와주는 앱. 여러 모델에 한 번에 묻고 답을 나란히 봅니다. 자주 쓰는 구성은 프리셋으로. 스킬과 에이전트마다 모델을 따로 정합니다.`),
      T(`The CLI tools you already use come in as they are, so your current subscriptions keep working. No new subscription.`,
        `쓰던 CLI 도구는 그대로 가져옵니다. 지금 구독 그대로, 새 구독 없이.`),
    ],
  };

  FX.DETAIL.saves = {
    body: [
      T(`"Wait, where did I see that?" Links, screenshots and posts, scattered across every app.`,
        `"그거 어디서 봤더라." 링크, 캡처, 게시물이 앱마다 흩어져 있습니다.`),
      T(`An app that brings what I save everywhere back into one place, and shows what I've been into lately.`,
        `여기저기 저장한 것을 한곳으로 모으고, 요즘 관심사를 보여 주는 앱.`),
    ],
  };
})(window.FX);
