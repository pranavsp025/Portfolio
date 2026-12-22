import { useEffect, useState, useCallback } from "react";
import { Gamepad2, Menu, X } from "lucide-react";
import { Section } from "./components/Section";
import { SectionHeader } from "./components/SectionHeader";
import { TextRunner } from "./components/TextRunner";
import { CaseStudies, Experience, Projects } from "./components/Work";
import { StreamDemo } from "./components/StreamDemo";
import { LiveDashboard } from "./components/LiveDashboard";
import { LINKS } from "./data";

const SECTIONS = [
  { id: "home", label: "home" },
  { id: "about", label: "about" },
  { id: "experience", label: "experience" },
  { id: "work", label: "work" },
  { id: "lab", label: "lab" },
  { id: "stack", label: "stack" },
  { id: "contact", label: "contact" },
];

const STACK = [
  "TypeScript", "React", "Next.js", "Vite",
  "Tailwind", "ShadCN", "Redux Toolkit", "GraphQL",
  "SSE & WebSockets", "GSAP", "Framer Motion", "Chart.js",
  "Material UI", "Java · Spring Boot", "Python", "Whisper",
  "Gemini API", "Docker", "Jest", "Node.js",
  "NumPy · DSP", "Echo cancellation", "sherpa-onnx", "GTK · WebKitGTK",
];

const btn = "rounded-md border px-4 py-2 font-medium uppercase tracking-widest transition-all";

export default function App() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [menu, setMenu] = useState(false);
  const exitGame = useCallback(() => setPlaying(false), []);

  // Track active section via IntersectionObserver
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.idx)); }),
      { threshold: 0.4 },
    );
    SECTIONS.forEach((s) => { const el = document.getElementById(s.id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);

  const scrollToSection = useCallback((idx: number) => {
    const clamped = Math.max(0, Math.min(SECTIONS.length - 1, idx));
    document.getElementById(SECTIONS[clamped].id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);
  const goTo = useCallback((id: string) => scrollToSection(SECTIONS.findIndex((s) => s.id === id)), [scrollToSection]);

  // Keyboard navigation
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLElement && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;
      if (e.key === "PageUp") { e.preventDefault(); scrollToSection(active - 1); }
      else if (e.key === "PageDown") { e.preventDefault(); scrollToSection(active + 1); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, scrollToSection]);

  // close the hamburger menu with Esc or a click outside
  useEffect(() => {
    if (!menu) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    const out = (e: MouseEvent) => { if (!(e.target as Element).closest("#nav-menu, [aria-controls='nav-menu']")) setMenu(false); };
    addEventListener("keydown", k); addEventListener("mousedown", out);
    return () => { removeEventListener("keydown", k); removeEventListener("mousedown", out); };
  }, [menu]);

  const sec = (i: number) => ({ id: SECTIONS[i].id, idx: i });
  const num = (i: number) => String(i).padStart(2, "0");

  return (
    <div className="relative min-h-screen bg-background text-foreground font-mono selection:bg-primary selection:text-primary-foreground">
      {/* Grid backdrop */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 opacity-[0.35]"
        style={{
          backgroundImage: "linear-gradient(var(--grid-color) 1px, transparent 1px), linear-gradient(90deg, var(--grid-color) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage: "radial-gradient(ellipse at center, black 40%, transparent 85%)",
        }}
      />

      {/* Top nav */}
      <header className="fixed top-0 left-0 right-0 z-40 border-b border-border/60 backdrop-blur-md bg-background/70">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2 text-sm">
            <span className="inline-block h-2 w-2 rounded-full bg-primary shadow-[0_0_12px_var(--primary)]" />
            <span className="font-semibold tracking-wider">pranav.p</span>
            <span className="hidden text-muted-foreground sm:inline xl:hidden 2xl:inline">/ software engineer</span>
          </div>
          <nav className="flex items-center gap-5 text-xs uppercase tracking-widest text-muted-foreground">
            <div className="hidden items-center gap-4 xl:flex">
              {SECTIONS.map((s, i) => (
                <button key={s.id} onClick={() => scrollToSection(i)} className={`transition-colors hover:text-foreground ${active === i ? "text-primary" : ""}`}>
                  {num(i + 1)}. {s.label}
                </button>
              ))}
            </div>
            {/* hamburger when the sections don't fit in one row */}
            <button onClick={() => setMenu(!menu)} aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu} aria-controls="nav-menu"
              className="grid h-9 w-9 place-items-center rounded border border-border transition-colors hover:border-primary hover:text-primary xl:hidden">
              {menu ? <X size={18} /> : <Menu size={18} />}
            </button>
          </nav>
        </div>
        {menu && (
          // compact terminal-style popover anchored under the hamburger
          <div id="nav-menu" className="absolute right-6 top-[calc(100%+10px)] z-50 w-60 origin-top-right animate-[menu-in_.18s_ease-out] rounded-lg border border-border bg-card/95 p-2 shadow-[0_20px_50px_-15px_var(--primary)] backdrop-blur-md xl:hidden">
            <p className="px-3 pb-2 pt-1 text-[10px] uppercase tracking-[0.3em] text-primary">&gt; nav.open()</p>
            <ul className="text-xs uppercase tracking-widest">
              {SECTIONS.map((s, i) => (
                <li key={s.id} className="animate-[menu-item_.25s_ease-out_both]" style={{ animationDelay: `${i * 30}ms` }}>
                  <button onClick={() => { setMenu(false); scrollToSection(i); }}
                    className={`group flex w-full items-center gap-3 rounded px-3 py-2 text-left transition-colors hover:bg-primary/10 hover:text-primary ${active === i ? "text-primary" : "text-muted-foreground"}`}>
                    <span className={`w-2 text-primary transition-opacity ${active === i ? "opacity-100" : "opacity-0 group-hover:opacity-60"}`}>▸</span>
                    <span className="text-[10px] text-muted-foreground/70">{num(i + 1)}</span>{s.label}
                  </button>
                </li>
              ))}
            </ul>
            <a href={LINKS.resume} target="_blank" rel="noreferrer" onClick={() => setMenu(false)}
              className="mt-2 flex items-center justify-between rounded border border-border px-3 py-2 text-[10px] uppercase tracking-widest transition-colors hover:border-primary hover:text-primary">
              résumé <span>↓</span>
            </a>
          </div>
        )}
      </header>

      <main className="relative mx-auto max-w-6xl px-6 pr-6 md:pr-6">
        {/* home */}
        <Section {...sec(0)}>
          <div className="flex min-h-screen flex-col justify-center py-24">
            <p className="mb-6 text-xs uppercase tracking-[0.4em] text-primary">&gt; portfolio.init()</p>
            <h1 className="text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl">
              I build <span className="text-primary">interfaces</span>
              <br />
              that feel <span className="text-accent italic">alive</span>.
            </h1>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
              Software engineer with 2.5 years of experience turning heavy data loads, like live AI streaming and complex dashboards, into seamless user interfaces.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4 text-xs">
              <button onClick={() => goTo("work")} className={`${btn} border-primary bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground hover:shadow-[0_0_24px_var(--primary)]`}>
                See work →
              </button>
              <a href={LINKS.resume} target="_blank" rel="noreferrer" className={`${btn} border-border hover:border-foreground`}>
                Résumé ↓
              </a>
              <button onClick={() => setPlaying(true)} title="Play: shoot the letters off this page" aria-label="Play the letter game"
                className="hidden h-[34px] w-[34px] place-items-center rounded-md border border-accent bg-accent/10 text-accent transition-all hover:bg-accent hover:text-accent-foreground hover:shadow-[0_0_24px_var(--accent)] md:grid">
                <Gamepad2 size={16} />
              </button>
            </div>
          </div>
        </Section>

        {/* about */}
        <Section {...sec(1)}>
          <div className="flex min-h-screen flex-col justify-center py-24">
            <SectionHeader num={num(1)} title="about" />
            <div className="mt-10 grid gap-10 md:grid-cols-5">
              <div className="md:col-span-3 space-y-5 text-base leading-relaxed text-muted-foreground">
                <p>
                  I'm <span className="text-foreground">Pranav</span>, Frontend Engineer building scalable web apps and responsive UIs using React, Next.js, Vite, TypeScript, Tailwind, Shadcn, and Material UI.
                </p>
                <p>
                  Experienced in engineering low-latency streaming tools and AI chatbots via <span className="text-foreground">SSE</span>, <span className="text-foreground">WebSockets</span>, and <span className="text-foreground">Event-JSON</span> parsing secured with Keycloak Auth.
                </p>
                <p>
                  Skilled in optimizing data-heavy dashboards and complex async API traffic using GraphQL (Apollo), Redux Toolkit (RTK), and REST APIs, with Chart.js and Recharts for rich data visualization. Also work on Java Spring Boot services.
                </p>
                <p>
                  Outside work, I build AI tools in <span className="text-foreground">Python</span>, like an open-source call transcriber that runs <span className="text-foreground">Whisper</span> speech-to-text and speaker identification entirely on-device, with <span className="text-foreground">Gemini</span>-powered summaries.
                </p>
              </div>
              <div className="md:col-span-2 h-fit rounded-lg border border-border bg-card/60 p-6 backdrop-blur">
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground">now</p>
                <ul className="mt-3 space-y-2 text-sm">
                  <li className="flex justify-between gap-4"><span className="text-muted-foreground">location</span><span>Kerala, India</span></li>
                  <li className="flex justify-between gap-4"><span className="text-muted-foreground">role</span><span>Software Engineer</span></li>
                  <li className="flex justify-between gap-4"><span className="text-muted-foreground">company</span><span className="text-right">KeyValue Software Systems</span></li>
                  <li className="flex justify-between gap-4"><span className="text-muted-foreground">timezone</span><span>IST / UTC+5:30</span></li>
                </ul>
                <a href={LINKS.resume} target="_blank" rel="noreferrer" className="mt-5 block rounded border border-border px-3 py-2 text-center text-xs uppercase tracking-widest transition-colors hover:border-primary hover:text-primary">
                  download résumé ↓
                </a>
              </div>
            </div>
          </div>
        </Section>

        {/* experience */}
        <Section {...sec(2)}>
          <div className="flex min-h-screen flex-col justify-center py-24">
            <SectionHeader num={num(2)} title="experience" />
            <Experience />
          </div>
        </Section>

        {/* work */}
        <Section {...sec(3)}>
          <div className="flex min-h-screen flex-col justify-center py-24">
            <SectionHeader num={num(3)} title="selected work" />
            <h3 className="mt-10 text-xs uppercase tracking-widest text-primary">professional</h3>
            <CaseStudies />
            <h3 className="mt-14 text-xs uppercase tracking-widest text-primary">personal projects</h3>
            <Projects />
          </div>
        </Section>

        {/* lab */}
        <Section {...sec(4)}>
          <div className="flex min-h-screen flex-col justify-center py-24">
            <SectionHeader num={num(4)} title="lab" />
            <p className="mt-3 text-sm text-muted-foreground">Small live versions of what I build at work. Both run in your browser with mocked data, so poke at them.</p>
            <div className="mt-8 space-y-5">
              <StreamDemo />
              <LiveDashboard />
            </div>
          </div>
        </Section>

        {/* stack */}
        <Section {...sec(5)}>
          <div className="flex min-h-screen flex-col justify-center py-24">
            <SectionHeader num={num(5)} title="stack" />
            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
              {STACK.map((s, i) => (
                <div key={s} className="rounded-lg border border-border bg-card/60 p-4 backdrop-blur transition-colors hover:border-primary hover:text-primary">
                  <p className="text-[10px] text-muted-foreground">{String(i + 1).padStart(2, "0")}</p>
                  <p className="mt-1 text-sm font-medium">{s}</p>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* contact */}
        <Section {...sec(6)}>
          <div className="flex min-h-screen flex-col justify-center py-24">
            <SectionHeader num={num(6)} title="contact" />
            <div className="mt-10 max-w-2xl">
              <p className="text-3xl leading-snug md:text-4xl">
                Got a product with a <span className="text-primary">tricky interface</span> or a <span className="text-accent">wild idea</span>? Let's talk.
              </p>
              <div className="mt-10 space-y-3 text-sm">
                {[
                  ["email", LINKS.email, `mailto:${LINKS.email}`],
                  ["github", "@pranavsp025", LINKS.github],
                  ["linkedin", "@p-pranav-721023235", LINKS.linkedin],
                  ["résumé", "download PDF", LINKS.resume],
                ].map(([k, v, href]) => (
                  <a key={k} href={href} target="_blank" rel="noreferrer"
                    className="group flex items-center justify-between rounded-lg border border-border bg-card/60 p-4 backdrop-blur transition-colors hover:border-primary">
                    <span><span className="text-muted-foreground">{k} —</span> {v}</span>
                    <span className="text-muted-foreground group-hover:text-primary">→</span>
                  </a>
                ))}
              </div>
              <p className="mt-16 text-xs text-muted-foreground">© 2026 Pranav · built with too much coffee</p>
            </div>
          </div>
        </Section>
      </main>

      {playing && <TextRunner onExit={exitGame} />}
    </div>
  );
}
