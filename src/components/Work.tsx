import { useState } from "react";
import { CASE_STUDIES, EXPERIENCE, PROJECTS, type CaseStudy } from "../data";

const chip = "rounded border border-border bg-background/40 px-2 py-0.5 text-[10px] uppercase tracking-wider text-muted-foreground";

export function Experience() {
  return (
    <ol className="relative mt-10 space-y-10 border-l border-border pl-8">
      {EXPERIENCE.map((e, i) => (
        <li key={e.role} className="relative">
          <span className={`absolute -left-[37px] top-1.5 h-3 w-3 rounded-full border-2 ${i === 0 ? "border-primary bg-primary shadow-[0_0_12px_var(--primary)]" : "border-border bg-background"}`} />
          <p className="text-[10px] uppercase tracking-widest text-muted-foreground">{e.period}</p>
          <h3 className="mt-1 text-xl font-semibold">
            {e.role} <span className="text-muted-foreground">@ {e.company}</span>
          </h3>
          <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-muted-foreground">
            {e.points.map((p) => (
              <li key={p} className="flex gap-2"><span className="text-primary">▸</span>{p}</li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}

function CaseCard({ c }: { c: CaseStudy }) {
  const [open, setOpen] = useState(false);
  return (
    <article className={`rounded-lg border bg-card/70 p-6 backdrop-blur transition-all ${open ? "border-primary md:col-span-2" : "border-border hover:-translate-y-1 hover:border-primary hover:shadow-[0_20px_60px_-20px_var(--primary)]"}`}>
      <button onClick={() => setOpen(!open)} aria-expanded={open} className="w-full text-left">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[10px] uppercase tracking-widest text-accent">{c.tag}</p>
            <h3 className="mt-1 text-2xl font-semibold">{c.name}</h3>
          </div>
          <span className={`text-xl text-muted-foreground transition-transform ${open ? "rotate-45 text-primary" : ""}`}>+</span>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{c.summary}</p>
      </button>
      <div className={`grid transition-all duration-500 ${open ? "mt-5 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
        <div className="overflow-hidden">
          <p className="text-[10px] uppercase tracking-widest text-primary">the problem</p>
          <p className="mt-2 text-sm leading-relaxed">{c.problem}</p>
          <p className="mt-5 text-[10px] uppercase tracking-widest text-primary">what i built</p>
          <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-muted-foreground">
            {c.built.map((b) => <li key={b} className="flex gap-2"><span className="text-primary">▸</span>{b}</li>)}
          </ul>
        </div>
      </div>
      <div className="mt-5 flex flex-wrap gap-2">{c.stack.map((s) => <span key={s} className={chip}>{s}</span>)}</div>
    </article>
  );
}

export function CaseStudies() {
  return (
    <>
      <p className="mt-3 text-sm text-muted-foreground">Professional work at KeyValue. Client details kept private; click a card for the full story.</p>
      <div className="mt-8 grid gap-5 md:grid-cols-2">{CASE_STUDIES.map((c) => <CaseCard key={c.name} c={c} />)}</div>
    </>
  );
}

export function Projects() {
  return (
    <div className="mt-8 grid gap-5 md:grid-cols-2">
      {PROJECTS.map((p) => (
        <a key={p.name} href={p.url} target="_blank" rel="noreferrer"
          className="group relative overflow-hidden rounded-lg border border-border bg-card/70 p-6 backdrop-blur transition-all hover:-translate-y-1 hover:border-primary hover:shadow-[0_20px_60px_-20px_var(--primary)]">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-widest text-accent">{p.tag}</p>
              <h3 className="mt-1 text-2xl font-semibold">{p.name}</h3>
            </div>
            <span className="text-muted-foreground transition-transform group-hover:-translate-y-1 group-hover:translate-x-1">↗</span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
          <div className="mt-5 flex flex-wrap gap-2">{p.stack.map((s) => <span key={s} className={chip}>{s}</span>)}</div>
        </a>
      ))}
    </div>
  );
}
