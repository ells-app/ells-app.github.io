// All wording of the site. Korean follows the app's copy rules (docs/design/COPY_KO.md in the app repository):
// buttons and labels are short nouns, explanations use the polite "해요" style.

export const REPO = "https://github.com/ells-app/ells";
export const DOWNLOAD = `${REPO}/releases/latest`;
export const VIRUSTOTAL = "https://www.virustotal.com/";
// The number of GitHub stars next to the download button. Off while the number is small.
export const SHOW_STARS = false;
const BLOB = `${REPO}/blob/main/`;
const anchor = (file: string, section: string) => `${BLOB}${file}#${encodeURIComponent(section)}`;

// The line colours of the app: green, blue, orange. They are used for lines and stations only.
export type Line = 1 | 2 | 3;

interface Team { line: Line; name: string; text: string; stations: number }

const ko = {
  lang: "ko",
  home: "/",
  prefix: "",
  other: "/en",
  title: "ells | AI 팀에게 일 시키기",
  description: "정거장마다 AI를 놓고 선으로 잇습니다. 내 PC에서, 내 AI 계정으로 실행되는 무료 Windows 앱입니다.",
  skip: "본문으로 건너뛰기",
  nav: { label: "주 메뉴", about: "소개", use: "사용법", install: "설치", news: "소식", docs: "문서", get: "받기", lang: "언어" },
  docsUrl: `${REPO}/blob/main/README.ko.md`,
  download: "Windows용 받기",
  windowsOnly: "지금은 Windows만 지원합니다.",
  free: "무료",
  copy: "복사",
  copied: "복사됨",
  hero: {
    title: ["AI 팀에게", "일 시키기."],
    lead: "정거장마다 AI를 놓고 선으로 잇습니다. 앞 AI가 끝낸 일을 다음 AI가 이어받습니다. 내 PC에서, 내 AI 계정으로 실행됩니다.",
    learn: "사용법 보기",
    appLanguage: "",
  },
  map: {
    caption: "실행 화면",
    note: "보여 주기용으로 그린 장면입니다. 실제 일은 앱에서 합니다.",
    alt: "글 다듬기 팀의 노선도. 초안 넣기, 비평, 고치기, 점수 매기기, 받기 순서로 일하고, 점수가 85점 미만이면 비평으로 되돌아갑니다.",
    team: "글 다듬기 팀",
    stations: ["초안 넣기", "비평", "고치기", "점수 매기기", "받기"],
    workers: ["내 글", "Claude Code", "Ollama qwen3", "Claude Code", "결과 문서"],
    seconds: ["", "41초", "12초", "9초", ""],
    running: "진행 중",
    loop: "85점 미만이면 다시",
    loopShort: "85점 미만이면 비평부터 다시",
    now: (n: number) => `${n}번째 정거장 실행 중`,
    done: "모두 끝났습니다",
    scores: [72, 88],
    points: (n: number) => `${n}점`,
    scored: (n: number) => `점수 ${n}점`,
    back: "비평으로 되돌아갑니다",
    replay: "다시 보기",
    example: "예시",
    given: { label: "넣은 것", lines: ["빛 색에 따라 식물 자라는 게 달랐음.", "빨간빛이 제일 빨랐던 것 같음."] },
    taken: { label: "받은 것", lines: ["빛의 색은 식물의 생장 속도를 바꿉니다.", "세 번 잰 결과, 빨간빛에서 가장 빨랐습니다."] },
    account: "사용량은 내 계정",
  },
  steps: {
    title: "세 단계면 팀이 됩니다.",
    note: "화면은 모의 실행으로 만든 예시입니다.",
    drawnNote: "화면을 단순하게 그린 그림입니다.",
    items: [
      { name: "정거장 놓기.", text: "할 일마다 정거장을 하나 놓습니다. 어떤 AI가 무슨 일을 할지 적습니다.", alt: ["편집기에서 비평 정거장을 골라 오른쪽에 설정 창이 열린 화면"] },
      { name: "선 잇기.", text: "이은 선이 순서가 됩니다. 점수가 낮으면 앞으로 돌아가는 선도 긋습니다.", alt: ["초안 넣기부터 받기까지 선으로 이어지고, 점수 매기기에서 비평으로 되돌아가는 선이 있는 노선도 화면"] },
      { name: "실행.", text: "실행을 누르면 AI가 차례로 일합니다. 끝나면 결과 문서가 맨 위에 옵니다.", alt: ["실행이 끝나 다듬은 글이 맨 위에 있고, 그 아래 노선도의 정거장이 모두 켜진 화면"] },
    ],
  },
  art: {
    add: "정거장 추가",
    cards: "카드로 편집",
    map: "노선도로 보기",
    job: "글을 읽고 고칠 점을 씁니다.",
    model: "모델",
    practice: "모의 실행 (0원)",
    sendTo: "다음으로 보낼 곳",
    sendBack: "결과가 부족하면 되돌리기",
    loop: "85점 미만이면 비평으로, 최대 3회",
    running: "5개 단계 중 2개 끝남",
    finished: "5개 단계 모두 끝남",
    resultTitle: "다듬은 글",
  },
  features: {
    title: ["요금은 ells가 아니라", "내 계정에서."],
    account: {
      title: "이미 쓰는 AI 그대로.",
      text: "새로 가입할 필요가 없습니다. 이미 로그인한 AI 도구를 연결합니다. ells는 요금을 받지 않습니다.",
      head: ["AI", "요금이 나가는 곳"],
      rows: [
        ["Claude Code", "구독 계정"],
        ["Codex", "ChatGPT 계정"],
        ["Gemini CLI", "구글 계정"],
        ["Ollama", "내 PC에서 무료"],
        ["API 키", "쓴 만큼 각 회사에"],
      ],
    },
    local: {
      title: "내 PC에서 실행됩니다.",
      text: "사용 통계를 보내지 않습니다. 앱과 기록은 내 PC 안에 있습니다. AI에 보내는 글만 그 AI 회사로 가며, Ollama만 쓰면 그 글도 PC를 벗어나지 않습니다.",
    },
    examples: {
      title: "예시 팀으로 바로 시작.",
      text: "아래 노선 중 하나를 열고 내 자료를 넣습니다. 정거장 하나만 바꿔도 내 팀이 됩니다.",
    },
  },
  lines: {
    title: "노선 안내.",
    text: "앱에 들어 있는 예시 팀입니다.",
    head: ["노선", "팀", "하는 일", "길이"],
    station: "정거장",
    teams: [
      { line: 1, name: "논문 요약 팀", text: "핵심을 정리하고 쉬운 말로 풉니다.", stations: 5 },
      { line: 3, name: "탐구 보고서 검토 팀", text: "논리, 실험 설계, 문장을 나눠 검토합니다.", stations: 6 },
      { line: 2, name: "글 다듬기 팀", text: "비평하고 고칩니다. 점수가 낮으면 다시 고칩니다.", stations: 5 },
      { line: 1, name: "회의록 정리 팀", text: "메모에서 결정과 할 일을 뽑습니다.", stations: 3 },
      { line: 3, name: "문제집 만들기 팀", text: "문제를 내고 다른 AI가 풀어 확인합니다.", stations: 5 },
      { line: 2, name: "코드 리뷰 팀", text: "버그와 읽기 쉬움을 살핍니다.", stations: 5 },
    ] as Team[],
  },
  install: {
    title: "설치.",
    steps: {
      get: { title: "받기.", text: "Windows 10 또는 11용 설치 파일을 받습니다. AI 연결이 하나 이상 필요합니다. 방법은 앱의 연결 화면에 있습니다." },
      warning: {
        title: "'Windows의 PC 보호' 넘기기.",
        text: "개인 개발자가 만든 무료 프로그램이라 유료 코드 서명 인증서가 없습니다. 이 저장소에서 받은 파일인지 확인한 뒤 '추가 정보' → '실행'을 누릅니다.",
        shots: ["'Windows의 PC 보호' 경고 창. '추가 정보' 링크와 '실행 안 함' 버튼이 있습니다.", "'추가 정보'를 누른 뒤의 경고 창. '실행' 버튼이 나타납니다."],
        foreign: "",
      },
      run: { title: "실행.", text: "내 계정에만 설치되며 관리자 권한이 필요 없습니다. 바탕 화면이나 시작 메뉴에서 ells를 엽니다." },
      first: { title: "처음 할 일.", text: "예시 팀을 열고 정거장마다 AI를 '모의 실행'으로 바꿔 한 번 실행합니다. 요금 없이 일의 흐름을 볼 수 있습니다." },
    },
    check: {
      title: "파일 확인.",
      text: "PowerShell에서 아래 명령을 실행합니다. 나온 값이 릴리스의 SHA256SUMS.txt와 같아야 합니다.",
    },
    remove: {
      title: "지우기.",
      text: "Windows 설정의 앱 목록에서 ells를 제거합니다. 기록과 결과가 담긴 %APPDATA%\\ells 폴더는 남습니다. 함께 지우려면 이어서 뜨는 제거 창에서 '기록과 결과도 지우기'를 체크하거나 폴더를 직접 지웁니다.",
    },
    panel: {
      latest: "최신 배포",
      unknown: "버전과 파일 정보는 릴리스 페이지에 있습니다.",
      releases: "릴리스 페이지",
      file: "파일",
      size: "크기",
      sha: "SHA256",
      scan: "검사 결과",
      soon: "Mac·Linux는 준비 중입니다.",
      changelog: "변경 기록",
    },
  },
  faq: {
    title: "자주 묻는 질문.",
    items: [
      { q: "요금이 드나요?", a: "ells는 무료입니다. AI 사용 요금은 연결한 내 계정에서 나갑니다. Ollama와 모의 실행은 요금이 없습니다." },
      { q: "설치 파일은 안전한가요?", a: "소스 코드를 모두 공개했습니다. 서명 인증서가 없어 Windows가 경고합니다. SHA256 값과 VirusTotal로 확인할 수 있습니다." },
      { q: "맥이나 리눅스에서도 쓸 수 있나요?", a: "지금은 Windows 10과 11만 지원합니다." },
      { q: "내 데이터는 어디에 저장되나요?", a: "기록, 결과, API 키는 내 PC에 저장됩니다. AI에 보내는 글만 고른 AI 회사로 갑니다. 만든 사람에게는 아무것도 가지 않습니다." },
      { q: "이름은 왜 ells인가요?", a: "L 두 개에서 왔습니다. L 모양 두 개가 하나의 일을 사이에 두고 맞물립니다. LLM의 LL이기도 합니다. '엘즈'라고 읽습니다." },
    ],
  },
  news: {
    title: "소식.",
    text: "앱의 변경 기록입니다. 지금은 영어로 적습니다.",
    none: "변경 기록은 릴리스 페이지에 있습니다.",
  },
  footer: {
    intro: "ells — 정거장마다 AI를 놓고 선으로 잇는 데스크톱 앱.",
    columns: [
      {
        title: "시작하기",
        links: [
          ["받기", DOWNLOAD],
          ["처음 할 일", "/install/#first"],
          ["연결할 수 있는 AI", anchor("README.ko.md", "ai-사용량은-내-계정으로")],
          ["문제 해결", `${BLOB}docs/TROUBLESHOOTING.ko.md`],
        ],
      },
      {
        title: "알아 두기",
        links: [
          ["데이터 저장 위치", anchor("README.ko.md", "설치-파일로-추천")],
          ["개인정보 안내", "/privacy/"],
          ["고지사항", "/notices/"],
          ["라이선스(MIT)", `${BLOB}LICENSE`],
          ["서드파티 라이선스", `${BLOB}THIRD_PARTY_NOTICES.md`],
        ],
      },
      {
        title: "함께 만들기",
        links: [
          ["저장소", REPO],
          ["의견·버그 남기기", `${REPO}/issues`],
          ["기여 방법", `${BLOB}CONTRIBUTING.md`],
          ["행동 강령", `${BLOB}CODE_OF_CONDUCT.md`],
          ["보안 문제 신고", `${BLOB}SECURITY.md`],
        ],
      },
      { title: "소식", links: [["변경 기록", "/news/"], ["릴리스", `${REPO}/releases`]] },
    ],
    terminus: "종점",
    build: "빌드",
  },
  notices: {
    title: "고지사항.",
    items: [
      { title: "상표.", text: "Claude·Claude Code는 Anthropic, ChatGPT·Codex는 OpenAI, Gemini는 Google, Ollama는 Ollama의 상표입니다. ells는 이들 회사와 관련이 없으며 후원이나 보증을 받지 않습니다." },
      { title: "요금.", text: "AI 사용 요금은 사용자가 연결한 각 서비스의 약관과 요금제를 따릅니다. ells는 요금을 받거나 대신 내지 않습니다." },
      { title: "AI 결과.", text: "AI가 만든 결과는 틀릴 수 있습니다. 중요한 판단에는 결과를 직접 확인하십시오." },
      { title: "보증 없음.", text: "ells는 MIT 라이선스에 따라 있는 그대로 제공되며, 명시적이든 묵시적이든 어떤 보증도 하지 않습니다." },
      { title: "이 사이트.", text: "쿠키, 분석 도구, 외부 글꼴을 쓰지 않습니다." },
    ],
    links: [["서드파티 고지 원문", `${BLOB}THIRD_PARTY_NOTICES.md`], ["MIT 라이선스 원문", `${BLOB}LICENSE`]],
  },
  privacy: {
    title: "개인정보 안내.",
    updated: "2026년 12월 28일 기준",
    items: [
      { title: "이 사이트.", text: "방문 정보를 수집하지 않습니다. 쿠키와 분석 도구가 없습니다. 사이트를 제공하는 GitHub Pages는 IP 주소 같은 접속 기록을 남길 수 있습니다." },
      { title: "앱.", text: "사용 통계를 보내지 않습니다. 기록과 결과는 내 PC의 %APPDATA%\\ells 폴더에 저장됩니다. 소스에서 실행하면 저장소의 data 폴더에 저장됩니다." },
      { title: "API 키.", text: "내 PC의 설정 파일(.env)에만 저장합니다. ells를 만든 사람에게 보내지 않습니다. 키는 AI를 부를 때 그 회사에 인증용으로만 전달됩니다." },
      { title: "AI에 보내는 글.", text: "사용자가 고른 AI 회사로 갑니다. 그 회사의 개인정보 정책을 따릅니다. Ollama는 내 PC 안에서 처리합니다." },
      { title: "문의.", text: "문의는 GitHub 이슈로 받습니다. 보안 문제는 공개 이슈가 아니라 보안 신고 기능을 씁니다." },
    ],
    links: [["GitHub 이슈", `${REPO}/issues`], ["보안 신고 방법", `${BLOB}SECURITY.md`]],
  },
  notFound: { title: "없는 페이지입니다.", back: "처음으로" },
};

export type Text = typeof ko;

const en: Text = {
  lang: "en",
  home: "/en/",
  prefix: "/en",
  other: "",
  title: "ells | Put a team of AIs to work",
  description: "Give each station an AI, connect them with lines, and they take turns. A free Windows app that runs on your PC with your own AI accounts.",
  skip: "Skip to content",
  nav: { label: "Main menu", about: "About", use: "How it works", install: "Install", news: "News", docs: "Docs", get: "Download", lang: "Language" },
  docsUrl: `${REPO}#readme`,
  download: "Download for Windows",
  windowsOnly: "Only Windows is supported for now.",
  free: "Free",
  copy: "Copy",
  copied: "Copied",
  hero: {
    title: ["Put a team of", "AIs to work."],
    lead: "Give each station an AI and connect them with lines. Each one picks up where the last one finished. It runs on your PC, with your own AI accounts.",
    learn: "See how it works",
    appLanguage: "The app's screens are Korean only for now.",
  },
  map: {
    caption: "A run",
    note: "A drawn scene. The real work happens in the app.",
    alt: "The line map of the writing polish team: draft, critique, rewrite, score, result. A score under 85 goes back to the critique.",
    team: "Writing polish team",
    stations: ["Draft", "Critique", "Rewrite", "Score", "Result"],
    workers: ["Your text", "Claude Code", "Ollama qwen3", "Claude Code", "A document"],
    seconds: ["", "41 s", "12 s", "9 s", ""],
    running: "running",
    loop: "Under 85, again",
    loopShort: "Under 85, back to the critique",
    now: (n: number) => `Station ${n} is running`,
    done: "All done",
    scores: [72, 88],
    points: (n: number) => `${n} points`,
    scored: (n: number) => `Score: ${n}`,
    back: "Back to the critique",
    replay: "Replay",
    example: "Example",
    given: { label: "What went in", lines: ["plants grew different under each colour.", "red was fastest i think."] },
    taken: { label: "What came out", lines: ["The colour of light changes how fast a plant grows.", "In three measurements, red light was fastest."] },
    account: "Usage goes to your account",
  },
  steps: {
    title: "Three steps make a team.",
    note: "Made-up data in practice mode.",
    drawnNote: "The app is in Korean for now. English UI is planned.",
    items: [
      { name: "Place stations.", text: "Add one station for each job, and write down which AI does what.", alt: ["Drawing of the editor: the critique station is selected and its settings are open on the right"] },
      { name: "Connect lines.", text: "Lines set the order. A line can also go back when the score is too low.", alt: ["Drawing of five stations joined by lines, with a line going back from the score to the critique"] },
      { name: "Run.", text: "Press run and the AIs work in turn. When they finish, the result document is at the top.", alt: ["Drawing of a run: two stations done and the rewrite running, then the finished text"] },
    ],
  },
  art: {
    add: "Add station",
    cards: "Cards",
    map: "Line map",
    job: "Reads the text and lists what to fix.",
    model: "Model",
    practice: "Practice mode (free)",
    sendTo: "Send to",
    sendBack: "Send back if it falls short",
    loop: "Under 85, back to the critique, up to 3 times",
    running: "2 of 5 stations done",
    finished: "All 5 stations done",
    resultTitle: "Polished text",
  },
  features: {
    title: ["ells does not bill you.", "Your own account does."],
    account: {
      title: "The AI you already use.",
      text: "Nothing new to sign up for: connect the AI tools you are already logged in to. ells charges nothing.",
      head: ["AI", "What pays for it"],
      rows: [
        ["Claude Code", "Your subscription"],
        ["Codex", "Your ChatGPT account"],
        ["Gemini CLI", "Your Google account"],
        ["Ollama", "Free on your PC"],
        ["API key", "Pay per use"],
      ],
    },
    local: {
      title: "It runs on your PC.",
      text: "No usage statistics are sent, the app is only reachable from your own PC, and records and results stay there. The text you give an AI does go to that AI company. With Ollama alone, nothing leaves.",
    },
    examples: {
      title: "Start from an example team.",
      text: "Open one of the lines below and add your own material. Change a single station to make the team yours.",
    },
  },
  lines: {
    title: "Line guide.",
    text: "The example teams built into the app.",
    head: ["Line", "Team", "What it does", "Length"],
    station: "stations",
    teams: [
      { line: 1, name: "Paper summary", text: "Pulls out the key points and explains them simply.", stations: 5 },
      { line: 3, name: "Research report review", text: "Checks logic, experiment design and wording separately.", stations: 6 },
      { line: 2, name: "Writing polish", text: "Critiques and rewrites, and tries again on a low score.", stations: 5 },
      { line: 1, name: "Meeting notes", text: "Turns notes into decisions and to-dos.", stations: 3 },
      { line: 3, name: "Workbook maker", text: "Writes questions and has another AI solve them.", stations: 5 },
      { line: 2, name: "Code review", text: "Looks for bugs and hard-to-read code.", stations: 5 },
    ],
  },
  install: {
    title: "Install.",
    steps: {
      get: { title: "Download.", text: "Get the installer on Windows 10 or 11. You need at least one AI connection; the connections screen in the app shows how." },
      warning: {
        title: "Getting past “Windows protected your PC”.",
        text: "ells is a free program by an individual developer, without a paid code signing certificate. Check that the file came from this repository, then click More info → Run anyway.",
        shots: ["The Korean “Windows protected your PC” window with the More info link and a Don't run button", "The same window after More info, with a Run anyway button"],
        foreign: "Screens shown from Korean Windows.",
      },
      run: { title: "Run it.", text: "It installs for your account only and needs no administrator rights. Start ells from the desktop or the Start menu." },
      first: { title: "First thing to do.", text: "Open an example team, set the AI of each station to practice mode (모의 실행) and run it once. It costs nothing and shows how the work flows." },
    },
    check: {
      title: "Check the file.",
      text: "Run this in PowerShell and compare the value with SHA256SUMS.txt on the release page.",
    },
    remove: {
      title: "Uninstall.",
      text: "Remove ells from the app list in Windows settings. The folder %APPDATA%\\ells with your records and results is kept. To delete it too, tick 'Also delete records and results' in the uninstall window that opens next, or delete the folder yourself.",
    },
    panel: {
      latest: "Latest release",
      unknown: "See the releases page for the version and file details.",
      releases: "Releases page",
      file: "File",
      size: "Size",
      sha: "SHA256",
      scan: "Scan",
      soon: "Mac and Linux are not available yet.",
      changelog: "Changelog",
    },
  },
  faq: {
    title: "FAQ.",
    items: [
      { q: "Does it cost anything?", a: "ells is free. AI usage goes to the accounts you connect. Ollama and practice mode cost nothing." },
      { q: "Is the installer safe?", a: "All the source code is public. Windows warns because there is no signing certificate; you can check the file with its SHA256 value and VirusTotal." },
      { q: "Can I use it on a Mac or Linux?", a: "Only Windows 10 and 11 are supported for now." },
      { q: "Where is my data stored?", a: "Records, results and API keys are stored on your PC. Only the text you give an AI goes to the AI company you chose. Nothing goes to the author." },
      { q: "Why is it called ells?", a: "Two L's interlock around one task. They are also the LL in LLM." },
    ],
  },
  news: {
    title: "News.",
    text: "The changelog of the app.",
    none: "See the releases page for the changelog.",
  },
  footer: {
    intro: "ells — a desktop app where you give each station an AI and connect them with lines.",
    columns: [
      {
        title: "Get started",
        links: [
          ["Download", DOWNLOAD],
          ["First thing to do", "/en/install/#first"],
          ["AI you can connect", anchor("README.md", "ai-usage-goes-through-your-own-account")],
          ["Troubleshooting", `${BLOB}docs/TROUBLESHOOTING.md`],
        ],
      },
      {
        title: "Good to know",
        links: [
          ["Where data is kept", anchor("README.md", "with-the-installer-recommended")],
          ["Privacy", "/en/privacy/"],
          ["Notices", "/en/notices/"],
          ["License (MIT)", `${BLOB}LICENSE`],
          ["Third-party licenses", `${BLOB}THIRD_PARTY_NOTICES.md`],
        ],
      },
      {
        title: "Build it with us",
        links: [
          ["Repository", REPO],
          ["Feedback and bugs", `${REPO}/issues`],
          ["Contributing", `${BLOB}CONTRIBUTING.md`],
          ["Code of conduct", `${BLOB}CODE_OF_CONDUCT.md`],
          ["Report a security problem", `${BLOB}SECURITY.md`],
        ],
      },
      { title: "News", links: [["Changelog", "/en/news/"], ["Releases", `${REPO}/releases`]] },
    ],
    terminus: "Terminus",
    build: "build",
  },
  notices: {
    title: "Notices.",
    items: [
      { title: "Trademarks.", text: "Claude and Claude Code are trademarks of Anthropic, ChatGPT and Codex of OpenAI, Gemini of Google, and Ollama of Ollama. ells is not affiliated with these companies, nor sponsored or endorsed by them." },
      { title: "Charges.", text: "AI usage is charged under the terms and plans of each service you connect. ells neither charges you nor pays for you." },
      { title: "AI output.", text: "Results made by AI can be wrong. Check them yourself before any important decision." },
      { title: "No warranty.", text: "ells is provided as is under the MIT License, without warranty of any kind, express or implied." },
      { title: "This website.", text: "No cookies, analytics or external fonts are used." },
    ],
    links: [["Third-party notices", `${BLOB}THIRD_PARTY_NOTICES.md`], ["MIT License", `${BLOB}LICENSE`]],
  },
  privacy: {
    title: "Privacy.",
    updated: "As of December 28, 2026",
    items: [
      { title: "This website.", text: "It collects nothing about visitors and has no cookies or analytics. GitHub Pages, which serves it, may keep access logs such as IP addresses." },
      { title: "The app.", text: "It sends no usage statistics. Records and results are stored on your PC in %APPDATA%\\ells, or in the data folder of the repository when you run from source." },
      { title: "API keys.", text: "They are stored only in a settings file (.env) on your PC and are not sent to the makers of ells. A key is passed to its AI company to authenticate your calls." },
      { title: "Text given to an AI.", text: "It goes to the AI company you choose and falls under that company's privacy policy. Ollama processes it on your PC." },
      { title: "Contact.", text: "Use GitHub issues. Report security problems privately, not in a public issue." },
    ],
    links: [["GitHub issues", `${REPO}/issues`], ["How to report a security problem", `${BLOB}SECURITY.md`]],
  },
  notFound: { title: "This page does not exist.", back: "Go to the start" },
};

export const text = { ko, en };
