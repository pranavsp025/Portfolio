import { useState, type ReactNode } from "react";
import { CASE_STUDIES, EXPERIENCE, PROJECTS } from "../data";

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

type CardProps = { name: string; tag: ReactNode; summary: string; label: string; about: string; built: string[]; stack: string[]; children?: ReactNode };

/** A project card that opens in place. Children sit at the bottom and stay visible when it is closed. */
function Card({ children, ...c }: CardProps) {
  const [open, setOpen] = useState(false);
  return (
    <article className={`rounded-lg border bg-card/70 p-6 backdrop-blur transition-all ${open ? "border-primary md:col-span-full" : "border-border hover:-translate-y-1 hover:border-primary hover:shadow-[0_20px_60px_-20px_var(--primary)]"}`}>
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
          <p className="text-[10px] uppercase tracking-widest text-primary">{c.label}</p>
          <p className="mt-2 text-sm leading-relaxed">{c.about}</p>
          <p className="mt-5 text-[10px] uppercase tracking-widest text-primary">what i built</p>
          <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-muted-foreground">
            {c.built.map((b) => <li key={b} className="flex gap-2"><span className="text-primary">▸</span>{b}</li>)}
          </ul>
        </div>
      </div>
      <div className="mt-5 flex flex-wrap gap-2">{c.stack.map((s) => <span key={s} className={chip}>{s}</span>)}</div>
      {children}
    </article>
  );
}

export function CaseStudies() {
  return (
    <>
      <p className="mt-3 text-sm text-muted-foreground">Professional work at KeyValue. Client details kept private; click a card for the full story.</p>
      <div className="mt-8 grid gap-5 md:grid-cols-2">{CASE_STUDIES.map((c) => <Card key={c.name} {...c} label="the problem" about={c.problem} />)}</div>
    </>
  );
}

const link = "rounded border border-border px-3 py-2 text-xs uppercase tracking-widest transition-colors hover:border-primary hover:text-primary";

export function Projects() {
  return (
    <>
      <p className="mt-3 text-sm text-muted-foreground">Things I build for myself. Click a card for the full story.</p>
      <div className="mt-8 grid grid-flow-dense gap-5 md:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((p) => (
          <Card key={p.name} {...p} label="what it is"
            tag={p.extension ? <><span className="mr-2 rounded border border-primary px-1.5 py-0.5 text-primary">Chrome extension</span>{p.tag}</> : p.tag}>
            <div className="mt-5 flex flex-wrap gap-2">
              <a href={p.github} target="_blank" rel="noreferrer" aria-label={`${p.name} on GitHub`} className={link}>github ↗</a>
              {p.site && <a href={p.site} target="_blank" rel="noreferrer" aria-label={`${p.name} site`} className={link}>visit site ↗</a>}
            </div>
          </Card>
        ))}
      </div>
    </>
  );
}
