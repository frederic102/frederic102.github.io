// Detail copy, part 2: photo backup app, MiDa, AI desktop app, capture collector. One flowing piece each, no section labels.
// Pre-release products stay nameless and high-level (owner 2026-11-27); counts from the repos are left out on purpose (content-rules 1.11).
window.FX = window.FX || {};
((FX) => {
  const T = (en, ko) => ({ en, ko });
  FX.DETAIL = FX.DETAIL || {};

  FX.DETAIL.photos = {
    body: [
      T(`With services like Google Photos, you are tied to their pricing and their storage limits, and access to your own account can be restricted suddenly, without a reason given. That unease never quite goes away.`,
        `구글 포토 같은 서비스에선 요금과 용량에 묶이고, 내 계정인데도 이유 없이 갑자기 접근이 막힐 수 있습니다. 그 불안은 늘 남아 있습니다.`),
      T(`Years of photos are too personal for that. They live on my own server, where pricing and access stay in my hands. My data, under my control.`,
        `몇 년 치 사진을 그렇게 맡겨 둘 수는 없습니다. 사진은 내 서버에 두고, 요금도 접근도 내가 정합니다. 데이터의 주인은 나입니다.`),
      T(`The phone's camera can do more than its stock setup allows. The app turns those capabilities on, so the camera works at its full potential.`,
        `폰 카메라에는 기본 설정이 잠가 둔 기능이 있습니다. 앱이 그 기능을 켜서, 카메라가 제 성능을 냅니다.`),
      T(`A gallery and camera app on the phone, with the whole library on my own server. It is a full gallery even before a server is connected, and once it is, backups happen on their own. Search in plain words, faces grouped, albums by place, duplicates found, and a memories feed for this day, trips and people. The old library comes over too.`,
        `폰에는 갤러리와 카메라 앱, 라이브러리는 통째로 내 서버에. 서버를 붙이기 전에도 완전한 갤러리이고, 붙이고 나면 백업은 알아서 됩니다. 문장으로 찾는 검색, 얼굴별 묶음, 장소별 앨범, 중복 찾기, 그날의 사진과 여행, 사람별로 묶는 추억까지. 기존 라이브러리도 그대로 옮겨 옵니다.`),
    ],
  };

  FX.DETAIL.mida = {
    body: [
      T(`Every time a video was needed, a fresh hunt for a downloader. And screen-recorded meetings where only the audio mattered.`,
        `필요한 영상이 생길 때마다 다운로더를 새로 찾아야 했습니다. 화면 녹화한 회의는 음성만 필요할 때가 많았고요.`),
      T(`What was missing was one tool that stays, instead of a new one every time.`,
        `필요했던 건 매번 새로 찾는 도구가 아니라, 계속 쓰는 도구 하나였습니다.`),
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
      T(`The AI tools that could really help are too complicated for people who don't write code. Answers cut out, subscriptions pile up, and every tool expects a developer's setup.`,
        `정말 도움이 될 AI 도구는 비개발자가 쓰기엔 너무 복잡합니다. 답은 끊기고, 구독은 쌓이고, 도구마다 개발자 수준의 설정을 요구합니다.`),
      T(`An app with the freedom to shape it to your own work, that simply helps.`,
        `업무에 맞게 고도화할 수 있는 자유도, 편하게 나를 도와주는 앱.`),
      T(`Ask several models at once, see the answers side by side, and keep the one that fits. Save the setups you use most as presets and switch in a click. Pick a model for each skill and each agent, so every job gets the right one.`,
        `여러 모델에 한 번에 묻고 답을 나란히 본 뒤, 맞는 것을 고릅니다. 자주 쓰는 구성은 프리셋으로 저장해 바로 바꿉니다. 스킬과 에이전트마다 모델을 따로 정해, 일마다 맞는 모델이 붙습니다.`),
      T(`The CLI tools you already use come in as they are, so your current subscriptions keep working. No new subscription, nothing to move. Files, web search, documents, images and audio, all in the same window.`,
        `쓰던 CLI 도구는 그대로 가져옵니다. 지금 구독 그대로, 새로 가입할 것도 옮길 것도 없이. 파일, 웹 검색, 문서, 이미지, 음성까지 같은 창에서.`),
    ],
  };

  FX.DETAIL.saves = {
    body: [
      T(`"Wait, where did I see that?" A link copied last week, a screenshot from a chat, a post scrolled past on X, Threads or Instagram. All in different places.`,
        `"그거 어디서 봤더라." 지난주에 복사한 링크, 대화방에서 찍은 캡처, X나 스레드, 인스타그램에서 지나친 글. 다 따로 흩어져 있습니다.`),
      T(`Another bookmark folder was never the answer. Saved things are only worth keeping if they come back.`,
        `북마크 폴더를 하나 더 만드는 건 답이 아니었습니다. 모아 둔 건 다시 돌아와야 의미가 있습니다.`),
      T(`An app that brings what I save everywhere back into one place, on the phone and on the PC, the moment it's saved.`,
        `여기저기 저장한 것을 폰과 PC 어디서든, 저장하는 순간 한곳으로 모으는 앱.`),
      T(`It groups everything into a few broad themes and shows what I've been into lately, by day, week, month or quarter. What I save stays on my own device.`,
        `모은 것을 몇 개의 큰 주제로 묶고, 요즘 관심사를 일, 주, 월, 분기별로 보여 줍니다. 모은 것은 내 기기 안에 둡니다.`),
    ],
  };
})(window.FX);
