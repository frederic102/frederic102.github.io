// Detail page copy, part 2: photo backup app, MiDa, AI desktop app, capture collector. Counts from the repos are left out on purpose (content-rules 1.11).
window.FX = window.FX || {};
((FX) => {
  const T = (en, ko) => ({ en, ko });
  FX.DETAIL = FX.DETAIL || {};

  // pre-release products (photos, assistant, saves): overview only, no mechanism detail (owner 2026-11-27)
  FX.DETAIL.photos = {
    why: T(
      `Photo subscriptions, storage ceilings and accounts locked without a reason given. I wanted my photos back in my own hands.`,
      `구독료와 용량 제한, 이유 없이 막히는 계정. 내 사진은 내가 쥐고 싶었습니다.`),
    how: [
      T(`A gallery and camera app on the phone, with the library on my own server.`, `폰에는 갤러리와 카메라 앱, 라이브러리는 내 서버에.`),
      T(`Backups happen on their own.`, `백업은 알아서 됩니다.`),
    ],
    now: T(`Pre-release. I use it every day on my phone.`, `공개 준비 중이고, 매일 제 폰에서 씁니다.`),
  };

  FX.DETAIL.mida = {
    why: T(
      `Every time I needed a video, I had to go hunting for a downloader all over again. I also kept needing just the audio out of screen-recorded meetings so I could transcribe it. Looking for a new tool each time was the real problem, so I built one that stays.`,
      `필요한 영상이 생길 때마다 다운로더를 새로 찾아 들어가야 했습니다. 화면 녹화해 둔 회의에서 음성만 뽑아 전사해야 할 때도 있었고요. 매번 새로 찾아야 하는 구조적 불편을 깨고자 만들었습니다.`),
    how: [
      T(`Three tiers: its own extractors for the major sites, page analysis for everything else, and as a last resort capture from my own Chrome or Edge.`,
        `세 단계로 받습니다. 주요 사이트는 자체 추출기, 그 밖은 페이지 분석, 그래도 안 되면 내 크롬이나 엣지로 캡처합니다.`),
      T(`It checks what it saved. ffprobe confirms the streams are really there, and a half-finished file never gets marked as done.`,
        `받은 파일을 확인합니다. ffprobe로 영상과 음성이 실제로 들어 있는지 보고, 반쪽짜리 파일은 완료로 치지 않습니다.`),
      T(`Audio downloads (MP3, M4A, FLAC, WAV, Opus), two-pass compression to a target size, audio pulled from local videos, and subtitles.`,
        `음원 받기(MP3, M4A, FLAC, WAV, Opus), 목표 용량에 맞춘 2-pass 압축, 내 영상에서 음성만 뽑기, 자막까지.`),
      T(`Pick videos from a YouTube channel or playlist, or subscribe to a channel.`, `유튜브 채널이나 재생목록에서 골라 받고, 채널을 구독할 수 있습니다.`),
      T(`One installer with FFmpeg inside and nothing else to set up. The same installer ships a command-line version for scripts.`,
        `FFmpeg가 들어 있는 설치 파일 하나로 끝나고, 따로 깔 런타임이 없습니다. 같은 설치 파일에 스크립트용 명령줄 버전도 들어 있습니다.`),
      T(`yt-dlp has been gone entirely since v2.0.0.`, `v2.0.0부터 yt-dlp를 완전히 걷어냈습니다.`),
    ],
    not: [
      T(`It never solves bot checks or CAPTCHAs, fakes a browser fingerprint, rotates IPs or gets around DRM. That rule is written down and enforced in the code.`,
        `봇 확인이나 CAPTCHA 풀기, 브라우저 지문 위장, IP 바꾸기, DRM 우회는 하지 않습니다. 규칙으로 적어 두고 코드로 막았습니다.`),
    ],
    now: T(`Public releases for Windows. Latest is v2.4.0 (2026-10-25).`, `Windows용 공개 릴리즈가 있고, 최신은 v2.4.0 (2026-10-25)입니다.`),
    next: T(`Channel subscriptions inside the app land in the next release.`, `앱 안 채널 구독이 다음 릴리즈에 들어갑니다.`),
    link: "https://github.com/frederic102/mida",
  };

  FX.DETAIL.assistant = {
    why: T(
      `AI tools that could really help were too complicated for someone who doesn't write code. I wanted the freedom to shape one to my work, and an app that simply helps.`,
      `제대로 도움이 될 AI 도구는 비개발자가 쓰기엔 너무 복잡했습니다. 업무에 맞게 고도화할 수 있는 자유도와, 편하게 나를 도와주는 앱이 필요했습니다.`),
    how: [
      T(`Ask several models at once and see the answers side by side.`, `여러 모델에 한 번에 묻고, 답을 나란히 봅니다.`),
      T(`Presets for the setups I use often.`, `자주 쓰는 구성을 프리셋으로 저장합니다.`),
      T(`A model chosen for each skill and each agent.`, `스킬과 에이전트마다 모델을 따로 정합니다.`),
      T(`The CLI tools I already use come in as they are, so my existing subscriptions keep working. No new subscription.`,
        `쓰던 CLI 도구를 그대로 가져와, 지금 구독을 그대로 씁니다. 새 구독이 필요 없습니다.`),
    ],
    now: T(`Pre-release. It runs every day on my PC.`, `공개 준비 중이고, 매일 제 PC에서 돌아갑니다.`),
  };

  FX.DETAIL.saves = {
    why: T(
      `"Where did I see that?" kept happening. The things I saved were scattered everywhere.`,
      `"그거 어디서 봤더라" 하는 일이 계속 생겼습니다. 저장해 둔 것들이 다 따로 흩어져 있었습니다.`),
    how: [
      T(`Collects what I save from different apps into one place.`, `여러 앱에서 저장한 것을 한곳에 모읍니다.`),
      T(`Shows what I've been into lately.`, `요즘 내 관심사를 보여 줍니다.`),
    ],
    now: T(`Pre-release.`, `공개 준비 중입니다.`),
  };
})(window.FX);
