// Portfolio content. Work projects are described without client names or confidential detail.

export const EXPERIENCE = [
  {
    role: "Software Engineer",
    company: "KeyValue Software Systems",
    period: "Oct 2026 — present",
    points: [
      "Lead frontend development of an AI analytics platform for a fintech client in mobile-game growth financing (React, TypeScript).",
      "Build real-time features over Server-Sent Events and WebSockets, with Keycloak-secured sessions.",
      "Instrument sign-up, chatbot and insights funnels with Mixpanel.",
      "Work on Spring Boot services for the AppsFlyer integration.",
    ],
  },
  {
    role: "Associate Software Engineer",
    company: "KeyValue Software Systems",
    period: "Jul 2024 — Oct 2026",
    points: [
      "Built the client's growth-financing dashboard with ROAS scenario modelling, editable cohort tables and Simplified Chinese localization.",
      "Built a Next.js marketing site with GSAP scroll animations and an SSR blog with Stripe payments.",
      "Built a contract lifecycle management dashboard on GraphQL with Apollo Client and Recharts.",
      "Improved load performance across dashboards with lazy loading and memoization.",
    ],
  },
];

export type CaseStudy = { name: string; tag: string; summary: string; problem: string; built: string[]; stack: string[] };

export const CASE_STUDIES: CaseStudy[] = [
  {
    name: "AI Analytics Platform",
    tag: "Fintech · Real-time AI",
    summary: "Streaming AI chat and live analytics for a mobile-game growth-financing platform.",
    problem: "Analysts needed answers from their data in seconds, with AI replies that stream in live and dashboards that stay in sync while new data lands.",
    built: [
      "Streaming AI chat over SSE with custom event-JSON parsers, automatic re-authentication when a stream fails, and polling for still-running sessions.",
      "Live data-sync progress over a WebSocket hook, with backfill and data-readiness states.",
      "Overview analytics: KPI picker, column-visibility toggles, multi-select filters with a single-option lock, timezone-aware date ranges.",
      "Insights feed and review flow, AppsFlyer/MMP onboarding, super-admin company switching and app-wide zoom.",
    ],
    stack: ["React", "TypeScript", "Vite", "Tailwind", "Shadcn", "SSE", "WebSockets", "Keycloak", "Mixpanel"],
  },
  {
    name: "Growth-Financing Dashboard",
    tag: "Fintech · Data viz",
    summary: "Scenario modelling and cohort analytics for financing game studios.",
    problem: "Underwriters had to project returns per cohort and test what-if scenarios without leaving the dashboard, in English and Chinese.",
    built: [
      "ROAS scenario modelling on draggable charts, with create and edit scenario flows.",
      "Editable cohort tables with spreadsheet-style copy and paste, plus a cumulative ROAS chart.",
      "Performance views with network breakdowns, column filters and thresholds; a rich-text report editor.",
      "Simplified Chinese localization with i18next; faster loads with lazy loading and memoization.",
    ],
    stack: ["React", "Redux Toolkit", "Chart.js", "Material UI", "i18next"],
  },
  {
    name: "Contract Lifecycle Dashboard",
    tag: "Enterprise · GraphQL",
    summary: "Tracks contracts from drafting to renewal and expiry.",
    problem: "Teams lost track of where each contract stood across drafting, review, approval, renewal and expiry.",
    built: [
      "A dashboard that follows every contract stage, backed by GraphQL APIs through Apollo Client.",
      "Interactive Recharts views for status, renewal timelines and pipeline metrics.",
      "An in-app document editor for drafting and editing contracts.",
    ],
    stack: ["React", "GraphQL", "Apollo Client", "Recharts"],
  },
  {
    name: "Marketing Site & Blog",
    tag: "Web · Next.js",
    summary: "Animated landing pages and an SSR blog with payments.",
    problem: "The product needed a fast, mobile-first marketing presence that captures leads, plus a paid content blog.",
    built: [
      "Landing pages with GSAP scroll animations, UTM tracking and Intercom chat; demo-booking and sign-in flows.",
      "A server-side-rendered blog with Stripe payments, newsletter signup and chart-driven articles.",
      "Jest unit tests across the blog codebase.",
    ],
    stack: ["Next.js", "GSAP", "SCSS", "Stripe", "Intercom", "Jest"],
  },
];

export type Project = { name: string; tag: string; extension?: boolean; summary: string; about: string; built: string[]; stack: string[]; github: string; site?: string };

export const PROJECTS: Project[] = [
  {
    name: "DayOS",
    tag: "Productivity · Full stack",
    summary: "A personal dashboard that keeps the whole day in one self-hosted app.",
    about: "One place for my work calendar, time logs, meetings, gym and links, running on my own machine with my own data.",
    built: [
      "Work calendar with time logs, and work-performance reports built from them.",
      "Meeting transcripts from Transcriber, with AI minutes from Gemini on demand.",
      "Gym tracker, a links board with previews, and Ctrl+K search and commands from any page.",
      "Starts with one script, locally or in Docker, and installs as an app from the browser.",
    ],
    stack: ["React", "TypeScript", "Tailwind", "FastAPI", "SQLModel", "SQLite", "Docker", "Gemini API"],
    github: "https://github.com/pranavsp025/DayOS",
  },
  {
    name: "Transcriber",
    tag: "AI · Open source",
    summary: "Records any call on Linux and transcribes it on-device with Whisper.",
    about: "Meeting notes without sending the recording to a transcription service: a top-bar app records the call and writes the transcript on the laptop itself.",
    built: [
      "Loudspeaker echo cancellation in NumPy: GCC-PHAT delay plus frequency-domain least squares.",
      "Repeated lines dropped using word timestamps, and speakers told apart with ONNX voice models.",
      "A GTK top-bar app that opens meetings in a native WebKitGTK window.",
      "Gemini summaries on demand.",
    ],
    stack: ["Python", "faster-whisper", "NumPy · DSP", "sherpa-onnx", "GTK 3 · WebKitGTK", "Gemini API", "PipeWire", "JavaScript"],
    github: "https://github.com/pranavsp025/Transcriber",
  },
  {
    name: "Hammo",
    tag: "Desktop pet · GNOME",
    summary: "A hamster who lives on the GNOME desktop and reacts to what happens there.",
    about: "He strolls along the bottom of the screen and on top of windows, rides along when they move, and climbs up to new ones.",
    built: [
      "Window-aware movement: he walks, jumps, climbs and falls on the real windows of the desktop.",
      "Reactions to music, computer load, battery, network, notifications and the mouse.",
      "Moods and habits: he eats, naps, trains, gets angry, and plays ball after an hour without a break.",
      "Private by design: he only notices that something happened, never reads titles or messages, and saves nothing.",
    ],
    stack: ["JavaScript", "GNOME Shell", "Python", "Sprite animation"],
    github: "https://github.com/pranavsp025/Hammo",
    site: "https://pranavsp025.github.io/Hammo/site/",
  },
  {
    name: "SpecSnap",
    tag: "Figma plugin · AI handoff",
    summary: "Turns a selected Figma frame into a compact text spec and a reference picture.",
    about: "AI coding tools do better with exact sizes and styles than with a screenshot alone. SpecSnap writes those out in few tokens.",
    built: [
      "A tree serializer that writes sizes, auto layout, colours, radius, shadows and typography as a short Markdown list.",
      "Token saving: hidden layers skipped, empty wrappers flattened, small icons collapsed to one line.",
      "Copy or download the spec with a reference PNG and a token estimate, with no network access.",
    ],
    stack: ["JavaScript", "Figma Plugin API", "HTML", "CSS"],
    github: "https://github.com/pranavsp025/figma-spec-snap",
  },
  {
    name: "Flipstrip",
    tag: "Dev tool · Animation",
    summary: "Drop in a sprite sheet, watch it move, and take away CSS, frames or a GIF.",
    about: "Finding frame sizes and writing steps() keyframes by hand is slow. Flipstrip does it in the browser, and images never leave the page.",
    built: [
      "Frame detection that looks for the empty space between frames, with manual grid controls.",
      "Playback at 1–60 fps with reverse, ping-pong, onion skin and pixel-sharp zoom.",
      "Exports CSS or Tailwind code, a looping GIF, a one-row strip, or every frame as PNGs in a ZIP.",
    ],
    stack: ["React", "TypeScript", "Tailwind", "Vite", "Canvas"],
    github: "https://github.com/pranavsp025/flipstrip",
    site: "https://pranavsp025.github.io/flipstrip/",
  },
  {
    name: "TrackPlay",
    tag: "Gaming Utilities",
    summary: "A high-performance session tracking dashboard for gamers.",
    about: "Play sessions and game stats in one dashboard.",
    built: [
      "Live telemetry parsing.",
      "Visual game-stat analytics.",
      "Low-latency data streams.",
    ],
    stack: ["React", "TypeScript", "Vite", "Tailwind"],
    github: "https://github.com/pranavsp025/TrackPlay",
    site: "https://track-play-drab.vercel.app/",
  },
  {
    name: "Ragequit",
    tag: "Game",
    extension: true,
    summary: "Drops a soldier onto any webpage so you can blow it to pieces, letter by letter.",
    about: "Every page becomes a level: the text is the scenery and the target. Exit, and the page is back to normal.",
    built: [
      "A canvas shooter that lifts the letters off the live page, with fire that spreads to nearby text.",
      "Three soldiers to unlock: single shots, triple shots, then rockets.",
      "A gravity mode where everything falls and can be thrown around.",
      "Access only to the tab you click it on, and nothing is sent anywhere.",
    ],
    stack: ["TypeScript", "WXT", "Manifest V3", "Canvas", "Matter.js"],
    github: "https://github.com/pranavsp025/ragequit",
    site: "https://pranavsp025.github.io/ragequit/site/",
  },
  {
    name: "Browser Blade",
    tag: "Game",
    extension: true,
    summary: "Turns any website into a dojo, with a samurai who slices the page apart.",
    about: "He runs along paragraphs, leaps between buttons and cuts pictures and pop-ups in half. Leave, and everything flies back into place.",
    built: [
      "Page elements cut along the line of the slash, with the pieces falling as physics bodies.",
      "Air jumps, wall jumps, slow time, and drops through platforms.",
      "Blades, hats and a hamster companion to unlock, one for every 100 things sliced.",
      "An exact repair of the page on exit.",
    ],
    stack: ["TypeScript", "WXT", "Manifest V3", "Canvas", "Matter.js"],
    github: "https://github.com/pranavsp025/browser-blade",
    site: "https://pranavsp025.github.io/browser-blade/site/",
  },
];

export const LINKS = {
  email: "pranavsp025@gmail.com",
  github: "https://github.com/pranavsp025",
  linkedin: "https://www.linkedin.com/in/p-pranav-721023235/",
  resume: "/resume.pdf",
};
