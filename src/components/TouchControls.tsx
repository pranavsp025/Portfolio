import { useRef, type PointerEvent, type ReactNode } from "react";
import { Crosshair, Move } from "lucide-react";
import type { TouchInput } from "../lib/touch-input";

const SIZE = 96, REACH = 34;                         // stick diameter, and how far the knob travels, px

function Stick({ label, className, children, onMove }: { label: string; className: string; children: ReactNode; onMove: (x: number, y: number, held: boolean, full: boolean) => void }) {
  const knob = useRef<HTMLDivElement>(null), finger = useRef<number | null>(null), full = useRef(false)
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (finger.current !== e.pointerId) return
    const r = e.currentTarget.getBoundingClientRect()
    let x = (e.clientX - r.left - r.width / 2) / REACH, y = (e.clientY - r.top - r.height / 2) / REACH
    const d = Math.hypot(x, y)
    if (d > 1) { x /= d; y /= d }
    if (knob.current) knob.current.style.transform = `translate(${x * REACH}px, ${y * REACH}px)`
    full.current = d > (full.current ? 0.8 : 0.95)                     // some slack, so a trembling thumb doesn't stutter
    e.currentTarget.dataset.full = String(full.current)
    onMove(x, y, true, full.current)
  }
  const end = (e: PointerEvent<HTMLDivElement>) => {
    if (finger.current !== e.pointerId) return
    finger.current = null; full.current = false
    e.currentTarget.dataset.full = "false"
    if (knob.current) knob.current.style.transform = ""
    onMove(0, 0, false, false)
  }
  return (
    <div data-game-bar role="application" aria-label={label} style={{ width: SIZE, height: SIZE }}
      onPointerDown={(e) => { if (finger.current !== null) return; finger.current = e.pointerId; e.currentTarget.setPointerCapture(e.pointerId); move(e) }}
      onPointerMove={move} onPointerUp={end} onPointerCancel={end} onLostPointerCapture={end} onContextMenu={(e) => e.preventDefault()}
      className={`fixed z-50 grid touch-none select-none place-items-center rounded-full border border-foreground/20 bg-foreground/5 [-webkit-touch-callout:none] ${className}`}>
      <div ref={knob} className="grid size-10 place-items-center rounded-full border border-foreground/30 bg-foreground/15 text-foreground/60">{children}</div>
    </div>
  )
}

/** See-through thumb controls: the left stick moves, the right one aims and fires while it is pulled to the edge. */
export function TouchControls({ onInput }: { onInput: (change: Partial<TouchInput>) => void }) {
  const low = "bottom-[calc(4.5rem+env(safe-area-inset-bottom))]"
  return (
    <>
      <Stick label="Move: push up to jump, down to drop" className={`left-4 ${low}`} onMove={(x, y) => onInput({ mx: x, my: y })}>
        <Move size={16} aria-hidden />
      </Stick>
      <Stick label="Aim: pull to the edge to fire" className={`right-4 transition-colors data-[full=true]:border-primary data-[full=true]:bg-primary/20 ${low}`}
        onMove={(x, y, held, full) => onInput({ ax: x, ay: y, aiming: held, fire: full })}>
        <Crosshair size={16} aria-hidden />
      </Stick>
      <p className={`pointer-events-none fixed left-1/2 z-50 w-36 -translate-x-1/2 animate-[hint-out_6s_ease-in_forwards] text-center text-[10px] leading-relaxed text-muted-foreground ${low}`}>
        left: up to jump, down to drop<br />right: pull to the edge to fire
      </p>
    </>
  )
}
