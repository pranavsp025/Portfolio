import { useEffect, useRef, useState } from "react";

/**
 * A mocked Server-Sent Events chat: replies stream in token by token, the raw event stream is shown
 * alongside, and you can drop the connection to watch it re-authenticate and resume where it stopped.
 * Everything runs in the browser; no server or AI is called.
 */
const ANSWERS: Record<string, string> = {
  "What does Pranav build?":
    "Real-time frontends. At work I lead the frontend of an AI analytics platform: a chat that streams answers over SSE, live data sync over WebSockets, and dashboards with KPI pickers, filters and timezone-aware ranges. On the side I build AI tools in Python, like an on-device call transcriber.",
  "SSE or WebSockets?":
    "Use SSE when the server talks and the client mostly listens, like streaming an AI reply: it is plain HTTP, easy to auth and resumes cleanly. Use WebSockets when both sides talk often, like live sync and progress updates. The platform I work on uses both, each for what it is good at.",
  "How does resume work?":
    "Each token carries an event id. If the stream drops, the client re-authenticates, reconnects with the last id it saw, and the server continues from there, so the reply picks up mid-sentence instead of starting over. Try the drop button while a reply is streaming.",
};

type Ev = { id: number; type: string; data: string };
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const typingDelay = () => 35 + Math.random() * 70;   // uneven gaps, like real token streams

export function StreamDemo() {
  const [q, setQ] = useState<string | null>(null);
  const [text, setText] = useState("");
  const [events, setEvents] = useState<Ev[]>([]);
  const [state, setState] = useState<"idle" | "streaming" | "reconnecting" | "done">("idle");
  const run = useRef(0), drop = useRef(false), log = useRef<HTMLDivElement>(null);

  useEffect(() => { log.current?.scrollTo({ top: log.current.scrollHeight }); }, [events]);

  const ask = async (question: string) => {
    const me = ++run.current;
    setQ(question); setText(""); setEvents([]); setState("streaming");
    const tokens = ANSWERS[question].match(/\S+\s*/g) ?? [];
    const push = (e: Ev) => setEvents((xs) => [...xs.slice(-40), e]);
    push({ id: 0, type: "open", data: '{"session":"demo"}' });
    for (let i = 0; i < tokens.length; i++) {
      if (run.current !== me) return;
      if (drop.current) {                                   // simulate a dropped stream → re-auth → resume from last id
        drop.current = false;
        setState("reconnecting");
        push({ id: i, type: "error", data: '{"reason":"network"}' });
        await sleep(700); push({ id: i, type: "auth", data: '{"token":"refreshed"}' });
        await sleep(500); push({ id: i, type: "resume", data: `{"lastEventId":${i}}` });
        setState("streaming");
      }
      await sleep(typingDelay());
      if (run.current !== me) return;
      setText((t) => t + tokens[i]);
      push({ id: i + 1, type: "token", data: JSON.stringify({ delta: tokens[i] }) });
    }
    push({ id: tokens.length + 1, type: "done", data: "{}" });
    setState("done");
  };

  const stop = () => { run.current++; setState("done"); };

  return (
    <div data-no-game className="grid gap-4 md:grid-cols-5">
      <div className="flex min-h-80 flex-col rounded-lg border border-border bg-card/70 p-5 backdrop-blur md:col-span-3">
        <div className="flex items-center justify-between">
          <p className="text-[10px] uppercase tracking-widest text-accent">streaming chat · SSE (mocked)</p>
          <span className={`flex items-center gap-1.5 text-[10px] uppercase tracking-widest ${state === "reconnecting" ? "text-yellow-400" : state === "streaming" ? "text-primary" : "text-muted-foreground"}`}>
            <span className={`h-1.5 w-1.5 rounded-full bg-current ${state === "streaming" || state === "reconnecting" ? "animate-pulse" : ""}`} />{state}
          </span>
        </div>
        <div className="mt-4 flex-1 space-y-3 text-sm leading-relaxed">
          {q ? (
            <>
              <p className="ml-auto w-fit max-w-[85%] rounded-lg bg-primary/15 px-3 py-2 text-foreground">{q}</p>
              <p className="max-w-[95%] text-muted-foreground">
                {text}
                {(state === "streaming" || state === "reconnecting") && <span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-primary" />}
              </p>
            </>
          ) : <p className="text-muted-foreground">Pick a question. The answer streams in token by token, the way an AI chat does.</p>}
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {Object.keys(ANSWERS).map((k) => (
            <button key={k} onClick={() => ask(k)} className="rounded border border-border px-3 py-1.5 text-xs transition-colors hover:border-primary hover:text-primary">{k}</button>
          ))}
          {state === "streaming" && <>
            <button onClick={() => (drop.current = true)} className="rounded border border-yellow-500/50 px-3 py-1.5 text-xs text-yellow-400 hover:bg-yellow-500/10">⚡ drop connection</button>
            <button onClick={stop} className="rounded border border-border px-3 py-1.5 text-xs text-muted-foreground hover:text-foreground">■ stop</button>
          </>}
        </div>
      </div>
      <div ref={log} className="h-80 overflow-y-auto rounded-lg border border-border bg-background/60 p-4 font-mono text-[11px] leading-5 md:col-span-2">
        <p className="mb-2 text-[10px] uppercase tracking-widest text-muted-foreground">event stream</p>
        {events.length === 0 && <p className="text-muted-foreground">waiting for events…</p>}
        {events.map((e, i) => (
          <p key={i} className="truncate">
            <span className="text-muted-foreground">id:{e.id} </span>
            <span className={e.type === "token" ? "text-primary" : e.type === "error" ? "text-red-400" : "text-accent"}>event:{e.type} </span>
            <span className="text-muted-foreground">data:{e.data}</span>
          </p>
        ))}
      </div>
    </div>
  );
}
