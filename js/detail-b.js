// Detail page copy, part 2: Trove, MiDa, Cue, Crumb. Counts from the repos are left out on purpose (content-rules 1.11).
window.FX = window.FX || {};
((FX) => {
  const T = (en, ko) => ({ en, ko });
  FX.DETAIL = FX.DETAIL || {};

  FX.DETAIL.trove = {
    why: T(
      `Google Photos meant a subscription and a storage ceiling, and I kept hearing about accounts getting locked with no reason given. On top of that, my phone camera was held back from what its hardware could do. I wanted my photos back in my own hands. Call it data sovereignty.`,
      `구글 포토는 구독료와 용량이 늘 걸렸고, 사유도 모른 채 계정 접근이 막히는 사례를 여럿 접했습니다. 폰 카메라는 성능에 족쇄가 채워져 있었고요. 내 사진은 내가 쥐고 싶었습니다. 데이터 주권 문제입니다.`),
    how: [
      T(`A self-hosted server for the library and a native Android app on the phone.`, `사진 라이브러리는 제가 돌리는 서버에, 폰에는 네이티브 안드로이드 앱을 두었습니다.`),
      T(`The app is a full gallery on its own, even with no server. Once a server is added, backup runs automatically over Wi-Fi only.`,
        `서버가 없어도 앱 자체로 완전한 갤러리입니다. 서버를 붙이면 Wi-Fi에서만 자동으로 백업합니다.`),
      T(`Search in plain Korean or English, face grouping, albums, place-based albums and duplicate detection.`,
        `한국어나 영어 문장으로 찾는 검색, 얼굴 묶기, 앨범, 장소별 자동 앨범, 중복 찾기.`),
      T(`The camera opens the ultrawide lens the phone hides, found by probing the camera's own characteristics. One finger zooms from ultrawide to high zoom, and high-zoom shots get on-device super-resolution.`,
        `카메라는 폰이 숨겨 둔 초광각 렌즈를 엽니다. 렌즈 ID를 박아 두지 않고 카메라 특성을 조사해서 찾습니다. 손가락 하나로 초광각부터 고배율까지 이어서 줌하고, 고배율 사진은 폰 안에서 초해상도로 다듬습니다.`),
      T(`A Google Takeout importer, written from scratch, to bring the old library over.`, `기존 라이브러리를 옮겨 오는 구글 테이크아웃 가져오기를 처음부터 새로 짰습니다.`),
      T(`A memories feed: on this day, trips, people.`, `그날의 사진, 여행, 사람별로 묶어 주는 추억 피드.`),
    ],
    not: [
      T(`The AI edit tools call an outside service, so they stay off until I turn them on.`,
        `AI 편집 기능은 외부 서비스를 부르기 때문에, 제가 켜기 전까지는 꺼져 있습니다.`),
    ],
    now: T(`Alpha, verified on one device. I use it every day on my phone.`, `알파 단계, 기기 1대에서 검증했습니다. 저는 매일 제 폰에서 씁니다.`),
    next: T(`Getting photo dates and places right across the whole library.`, `라이브러리 전체에서 사진 날짜와 장소를 바로잡는 작업을 다듬고 있습니다.`),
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

  FX.DETAIL.cue = {
    why: T(
      `Answers kept cutting out halfway or hitting a limit, and I'd have to send them again. I was paying for several AI services and jumping between their windows. And the tools that could fix this all felt built for developers. I wanted one window where my own key or a local model did everything.`,
      `답변이 도중에 끊기거나 한도에 걸려 다시 보내야 했습니다. 여러 AI 서비스를 오가며 구독하고 창을 바꿔야 했고, 기존 도구들은 다 너무 개발자 위주였습니다. 창 하나에서 내 키나 로컬 모델로 다 쓰고 싶었습니다.`),
    how: [
      T(`Paste one key from ChatGPT, Gemini, Groq or Hugging Face, or install Ollama and run AI on your own machine for free.`,
        `ChatGPT, Gemini, Groq, Hugging Face 중 키 하나만 붙이면 됩니다. 아니면 Ollama를 깔고 내 PC에서 무료로 돌립니다.`),
      T(`It picks the model for each job by itself: something light for a short question, something strong for long reasoning.`,
        `작업마다 모델을 알아서 고릅니다. 짧은 질문엔 가벼운 모델, 긴 추론엔 강한 모델.`),
      T(`When an answer stalls mid-stream, it switches to a backup AI inside the same turn and finishes. No pressing Send twice.`,
        `답이 도중에 멈추면 같은 턴 안에서 다른 AI로 넘어가 끝까지 답합니다. 전송을 다시 누를 필요가 없습니다.`),
      T(`When a tool fails it tries another route, and when a request is vague it asks one short question.`,
        `도구가 실패하면 다른 길을 시도하고, 요청이 모호하면 짧게 한 번 되묻습니다.`),
      T(`What I confirm gets remembered in a local store on my machine, and I can fix or delete any of it.`,
        `제가 확인해 준 내용은 제 PC의 로컬 저장소에 기억하고, 틀린 건 고치거나 지울 수 있습니다.`),
      T(`Files, web search, PDFs, DOCX, images and audio. Each tool asks for consent once, the first time.`,
        `파일, 웹 검색, PDF, DOCX, 이미지, 음성까지 다룹니다. 도구는 처음 쓸 때 한 번만 동의를 받습니다.`),
    ],
    now: T(`Windows beta (v0.8.1-beta, 2026-07-29). It runs every day on my PC. The installer is set to go out to a waitlist.`,
      `Windows 베타(v0.8.1-beta, 2026-07-29)이고, 매일 제 PC에서 돌아갑니다. 설치 파일은 대기자 명단으로 배포할 예정입니다.`),
    next: T(`Memory that removes its own duplicates, cites where a fact came from and checks itself for contradictions.`,
      `기억이 스스로 중복을 정리하고, 출처를 달고, 모순을 점검하게 만드는 게 다음입니다.`),
  };

  FX.DETAIL.crumb = {
    why: T(
      `"Where did I see that?" kept happening. Copied links, screenshots and posts I'd scrolled past were all in different places. I didn't want yet another bookmark folder I'd never open again.`,
      `"그거 어디서 봤더라" 하는 일이 계속 생겼습니다. 복사한 링크, 스크린샷, 지나가며 본 글이 다 따로 흩어져 있었습니다. 다시 열어 보지도 않을 북마크 폴더를 하나 더 만들고 싶지는 않았습니다.`),
    how: [
      T(`On Android and Windows it catches what I copy, posts I see on X, Threads and Instagram, screenshots and screen recordings, and saves them right away.`,
        `Android와 Windows에서 복사한 링크와 글, X·Threads·Instagram에서 본 게시물, 스크린샷과 화면 녹화를 바로 모읍니다.`),
      T(`Links opened in the browser and Windows downloads wait in a review queue. A batch can be cleared with one Undo.`,
        `브라우저에서 연 링크와 다운로드는 검토 대기열에서 기다립니다. 여러 개를 한 번에 지우고 한 번에 되돌릴 수 있습니다.`),
      T(`The You tab groups what I've saved into a few broad themes and shows it by day, week, month and quarter.`,
        `You 탭은 모은 것을 몇 개의 큰 주제로 묶고, 일, 주, 월, 분기별로 보여 줍니다.`),
      T(`The Today tab hands me three picks a day and learns from what I copy, post and turn down.`,
        `Today 탭은 하루 세 개씩 골라 주고, 제가 복사하고 올리고 넘긴 것에서 배웁니다.`),
      T(`Everything stays in a local database. Secrets are scrubbed before any AI call, and sensitive screens never go to AI at all.`,
        `모은 것은 기기 안 로컬 DB에 둡니다. AI에 보내기 전에 비밀정보를 지우고, 민감한 화면은 아예 보내지 않습니다.`),
      T(`Paste one API key and it finds the models that key can use. If one provider stops answering, it falls back to another.`,
        `API 키 하나를 붙이면 쓸 수 있는 모델을 찾아 주고, 한 곳이 응답하지 않으면 다른 AI로 넘어갑니다.`),
    ],
    not: [
      T(`Another bookmark archive. Saved things have to come back to me, or there's no point.`, `북마크 보관함을 하나 더 만드는 것. 모은 게 다시 저한테 돌아오지 않으면 의미가 없습니다.`),
    ],
    now: T(`In development. Checked on real Android and Windows builds.`, `개발 중입니다. Android와 Windows 빌드까지 실기기로 확인했습니다.`),
    next: T(`Release signing and wider device coverage before any public build.`, `공개 배포 전에 서명과 기기 범위를 갖추는 게 다음입니다.`),
  };
})(window.FX);
