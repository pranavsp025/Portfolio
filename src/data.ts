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

export const PROJECTS = [
  {
    name: "Transcriber",
    tag: "AI · Open source",
    desc: "Records any call on Linux and transcribes it on-device with Whisper. Cancels loudspeaker echo with a NumPy AEC (GCC-PHAT delay + frequency-domain least squares), drops repeated lines via word timestamps, tells speakers apart with ONNX voice models, and lives in a GTK top-bar app that opens meetings in a native WebKitGTK window. Gemini summaries on demand.",
    stack: ["Python", "faster-whisper", "NumPy · DSP", "sherpa-onnx", "GTK 3 · WebKitGTK", "Gemini API", "PipeWire", "JavaScript"],
    url: "https://github.com/pranavsp025/transcriber",
  },
  {
    name: "TrackPlay",
    tag: "Gaming Utilities",
    desc: "A high-performance session tracking dashboard for gamers. Live telemetry parsing, visual game-stat analytics, and low-latency data streams baked in.",
    stack: ["React", "TypeScript", "Vite", "Tailwind"],
    url: "https://track-play-drab.vercel.app/",
  },
];

export const LINKS = {
  email: "pranavsp025@gmail.com",
  github: "https://github.com/pranavsp025",
  linkedin: "https://www.linkedin.com/in/p-pranav-721023235/",
  resume: "/resume.pdf",
};
