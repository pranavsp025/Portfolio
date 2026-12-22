import { useEffect, useRef, useState } from "react";

/**
 * A mocked WebSocket feed driving a live chart. Drop the socket to see the reconnect with backoff,
 * then the missed points get backfilled so the chart has no gap. Runs entirely in the browser.
 */
const N = 60, TICK = 700;
type Pt = { t: number; v: number; backfill?: boolean };

const next = (prev: number) => Math.max(20, Math.min(180, prev + (Math.random() - 0.48) * 18));

export function LiveDashboard() {
  const [pts, setPts] = useState<Pt[]>(() => { let v = 90; return Array.from({ length: N }, (_, i) => ({ t: i, v: (v = next(v)) })); });
  const [status, setStatus] = useState<"live" | "paused" | "reconnecting" | "backfilling">("live");
  const [msgs, setMsgs] = useState(0);
  const missed = useRef(0);

  useEffect(() => {
    if (status !== "live" && status !== "reconnecting") return;
    const id = setInterval(() => {
      if (status === "reconnecting") { missed.current++; return; }   // messages lost while the socket is down
      setPts((xs) => [...xs.slice(1), { t: xs[xs.length - 1].t + 1, v: next(xs[xs.length - 1].v) }]);
      setMsgs((m) => m + 1);
    }, TICK);
    return () => clearInterval(id);
  }, [status]);

  const dropSocket = () => {
    missed.current = 0;
    setStatus("reconnecting");
    setTimeout(() => {                                     // reconnected: request what we missed, then go live
      setStatus("backfilling");
      setTimeout(() => {
        setPts((xs) => {
          let v = xs[xs.length - 1].v, t = xs[xs.length - 1].t
          const fill = Array.from({ length: Math.max(missed.current, 1) }, () => ({ t: ++t, v: (v = next(v)), backfill: true }))
          return [...xs, ...fill].slice(-N)
        });
        setMsgs((m) => m + missed.current);
        setStatus("live");
      }, 600);
    }, 2200);
  };

  const vs = pts.map((p) => p.v), last = vs[vs.length - 1], prev = vs[vs.length - 6] ?? last;
  const W = 600, H = 160, max = 200;
  const x = (i: number) => (i / (N - 1)) * W, y = (v: number) => H - (v / max) * H;
  const line = pts.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(p.v).toFixed(1)}`).join(" ");
  const p95 = [...vs].sort((a, b) => a - b)[Math.floor(vs.length * 0.95)];
  const color = { live: "text-primary", paused: "text-muted-foreground", reconnecting: "text-yellow-400", backfilling: "text-accent" }[status];

  return (
    <div data-no-game className="rounded-lg border border-border bg-card/70 p-5 backdrop-blur">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-[10px] uppercase tracking-widest text-accent">live dashboard · WebSocket (mocked)</p>
        <span className={`flex items-center gap-1.5 text-[10px] uppercase tracking-widest ${color}`}>
          <span className={`h-1.5 w-1.5 rounded-full bg-current ${status !== "paused" ? "animate-pulse" : ""}`} />{status}
        </span>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-3">
        {[
          ["requests / s", Math.round(last), last - prev],
          ["p95 latency", `${Math.round(p95 * 1.7)} ms`, 0],
          ["messages", msgs.toLocaleString(), 0],
        ].map(([label, v, d]) => (
          <div key={label as string} className="rounded-md border border-border bg-background/40 p-3">
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground">{label}</p>
            <p className="mt-1 text-xl font-semibold tabular-nums">
              {v}
              {d !== 0 && <span className={`ml-2 text-xs ${(d as number) > 0 ? "text-primary" : "text-red-400"}`}>{(d as number) > 0 ? "▲" : "▼"}{Math.abs(Math.round(d as number))}</span>}
            </p>
          </div>
        ))}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-4 h-40 w-full" preserveAspectRatio="none" role="img" aria-label="Live requests per second">
        <defs>
          <linearGradient id="lv" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="var(--primary)" stopOpacity=".35" /><stop offset="1" stopColor="var(--primary)" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75].map((g) => <line key={g} x1="0" x2={W} y1={H * g} y2={H * g} stroke="var(--border)" strokeDasharray="4 6" />)}
        <path d={`${line} L${W},${H} L0,${H} Z`} fill="url(#lv)" />
        <path d={line} fill="none" stroke="var(--primary)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        {pts.map((p, i) => p.backfill && <circle key={p.t} cx={x(i)} cy={y(p.v)} r="3" fill="var(--accent)" />)}
        <circle cx={x(N - 1)} cy={y(last)} r="4" fill="var(--primary)" />
      </svg>
      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
        <button onClick={() => setStatus(status === "paused" ? "live" : "paused")} disabled={status === "reconnecting" || status === "backfilling"}
          className="rounded border border-border px-3 py-1.5 transition-colors hover:border-primary hover:text-primary disabled:opacity-40">{status === "paused" ? "▶ resume" : "❚❚ pause"}</button>
        <button onClick={dropSocket} disabled={status !== "live"}
          className="rounded border border-yellow-500/50 px-3 py-1.5 text-yellow-400 hover:bg-yellow-500/10 disabled:opacity-40">⚡ drop socket</button>
        <span className="text-muted-foreground"><span className="text-accent">●</span> backfilled after reconnect</span>
      </div>
    </div>
  );
}
