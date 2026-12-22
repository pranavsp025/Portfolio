import { useEffect, useRef, useState } from "react";

/**
 * A run-and-gun mini game played on the page itself.
 * The text in <main> becomes the level: every letter is a platform tile and a target.
 * Arrows / WASD move, Shift runs, Space / W jumps, J / X fires, hold ↑ / ↓ to aim (8-way), ↓ + jump drops through, Esc exits.
 */

// ---- original pixel soldier (12×16), "." = transparent ----
const PAL: Record<string, string> = {
  H: "#2b6cb0", V: "#7df9ff", S: "#f2c08a", J: "#e8590c", B: "#3d2b1f", P: "#2d3748", K: "#0f0f14",
};
const TOP = [
  "....HHHH....",
  "...HHHHHH...",
  "...HVVVVH...",
  "...HSSSSH...",
  "....SSSS....",
  "...JJJJJ....",
  "..JJJJJJS...",
  "..JJJJJJS...",
  "..JJJJJ.....",
  "...BBBBB....",
];
const LEGS = {
  idle: ["...PPPPP....", "...PP.PP....", "...PP.PP....", "...PP.PP....", "..KKK.KKK...", "............"],
  walk1: ["...PPPPP....", "..PP...PP...", ".PP.....PP..", ".PP.....PP..", "KKK.....KKK.", "............"],
  walk2: ["...PPPPP....", "....PPP.....", "....PP.P....", "...PP..PP...", "...KK..KKK..", "............"],
  jump: ["...PPPPP....", "..PP..PP....", ".PP....PP...", "KK......KK..", "............", "............"],
};
const PX = 3, SW = 12 * PX, SH = 16 * PX;            // sprite size on screen
const HB = { x: 9, w: 18 };                          // hitbox (relative to sprite left)
const G = 0.7, JUMP = 12.5, WALK = 3.2, RUN = 6.2, BULLET = 15;

type Aim = "f" | "u" | "uf" | "d" | "df"
// muzzle position (sprite pixels) and direction for each aim
const AIM: Record<Aim, { mx: number; my: number; vx: number; vy: number; gun: [number, number][] }> = {
  f: { mx: 13.5, my: 6.5, vx: 1, vy: 0, gun: [[8, 6], [9, 6], [10, 6], [11, 6], [12, 6]] },
  u: { mx: 7.5, my: 0, vx: 0, vy: -1, gun: [[7, 1], [7, 2], [7, 3], [7, 4], [7, 5], [7, 6]] },
  uf: { mx: 12, my: 1.5, vx: 0.72, vy: -0.72, gun: [[8, 6], [9, 5], [10, 4], [11, 3], [11, 2]] },
  d: { mx: 7.5, my: 16, vx: 0, vy: 1, gun: [[7, 8], [7, 9], [7, 10], [7, 11], [7, 12]] },
  df: { mx: 12, my: 11.5, vx: 0.72, vy: 0.72, gun: [[8, 7], [9, 8], [10, 9], [11, 10], [11, 11]] },
}

type Char = { el: HTMLElement; x: number; y: number; w: number; h: number; alive: boolean; color: string };
type Bullet = { x: number; y: number; vx: number; vy: number; life: number };
type Bit = { x: number; y: number; vx: number; vy: number; life: number; color: string; s: number };

function drawSprite(ctx: CanvasRenderingContext2D, x: number, y: number, legs: string[], face: 1 | -1, aim: Aim, flash: boolean) {
  const rows = [...TOP, ...legs], a = AIM[aim]
  ctx.save()
  ctx.translate(Math.round(x + (face < 0 ? SW : 0)), Math.round(y))
  ctx.scale(face, 1)
  rows.forEach((r, j) => [...r].forEach((c, i) => { if (c !== ".") { ctx.fillStyle = PAL[c]; ctx.fillRect(i * PX, j * PX, PX, PX) } }))
  ctx.fillStyle = "#9aa0a6"                                   // blaster
  for (const [gx, gy] of a.gun) ctx.fillRect(gx * PX, gy * PX, PX, PX)
  if (flash) { ctx.fillStyle = "#ffd43b"; ctx.fillRect((a.mx - 1.5) * PX, (a.my - 1.5) * PX, 3 * PX, 3 * PX) }
  ctx.restore()
}

/** Split every text node in root into one span per letter; returns a function that restores the DOM. */
function shatter(root: HTMLElement): { chars: HTMLElement[]; restore: () => void } {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: (n) => (n.nodeValue?.trim() && !(n.parentElement?.closest("script,style,[data-no-game]")) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT),
  })
  const nodes: Text[] = []
  while (walker.nextNode()) nodes.push(walker.currentNode as Text)
  const chars: HTMLElement[] = [], swaps: [HTMLElement, Text][] = []
  for (const t of nodes) {
    const wrap = document.createElement("span")
    for (const ch of t.nodeValue!) {
      if (/\s/.test(ch)) { wrap.append(ch); continue }
      const s = document.createElement("span")
      s.textContent = ch
      wrap.append(s); chars.push(s)
    }
    t.replaceWith(wrap); swaps.push([wrap, t])
  }
  return { chars, restore: () => swaps.forEach(([w, t]) => w.replaceWith(t)) }   // original nodes go back, so React is unaffected
}

export function TextRunner({ onExit }: { onExit: () => void }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [score, setScore] = useState(0)

  useEffect(() => {
    const main = document.querySelector("main") as HTMLElement
    const cv = canvas.current!, ctx = cv.getContext("2d")!
    const { chars: els, restore } = shatter(main)
    let chars: Char[] = [], rows = new Map<number, Char[]>()
    // content box of main (inside its padding): where he spawns
    const bounds = () => {
      const r = main.getBoundingClientRect(), cs = getComputedStyle(main)
      return { l: r.left + scrollX + parseFloat(cs.paddingLeft), r: r.right + scrollX - parseFloat(cs.paddingRight) }
    }
    let box = { l: 0, r: innerWidth }
    const ROW = 40
    const measure = () => {
      const sy = window.scrollY, sx = window.scrollX
      chars = els.map((el, i) => {
        const r = el.getBoundingClientRect(), old = chars[i]
        return { el, x: r.left + sx, y: r.top + sy + r.height * 0.18, w: r.width, h: r.height * 0.7, alive: old ? old.alive : true, color: old?.color ?? getComputedStyle(el).color }
      })
      rows = new Map()
      for (const c of chars) {
        if (c.w < 1) continue
        for (let k = Math.floor(c.y / ROW); k <= Math.floor((c.y + c.h) / ROW); k++) (rows.get(k) ?? rows.set(k, []).get(k)!).push(c)
      }
    }
    const near = (y: number) => rows.get(Math.floor(y / ROW)) ?? []
    const resize = () => {
      const d = devicePixelRatio || 1
      cv.width = innerWidth * d; cv.height = innerHeight * d
      ctx.setTransform(d, 0, 0, d, 0, 0); ctx.imageSmoothingEnabled = false
      measure()
      box = bounds()
    }
    resize()
    document.fonts?.ready.then(measure)

    const p = { x: 0, y: 0, vx: 0, vy: 0, face: 1 as 1 | -1, ground: false, drop: 0, cool: 0, flash: 0, t: 0, float: false }
    box = bounds()
    /** Drop in at the start of the content, just below the header; the camera follows the fall. */
    const respawn = () => {
      box = bounds()
      p.x = box.l; p.y = cam + 70; p.vx = 0; p.vy = 0; p.drop = 0; p.ground = false
    }
    // camera: a float position we ease toward the target, so scrolling glides instead of stepping
    let cam = scrollY, setByUs = scrollY
    respawn()
    // you scrolled yourself: take over from there, and bring him along if he is now off screen
    const onScroll = () => {
      if (Math.abs(scrollY - setByUs) < 2) return
      cam = setByUs = scrollY
      if (p.y > scrollY + innerHeight || p.y + SH < scrollY) respawn()
    }
    addEventListener("scroll", onScroll, { passive: true })
    const bullets: Bullet[] = [], bits: Bit[] = []
    const keys = new Set<string>()
    let kills = 0, raf = 0

    const destroy = (c: Char) => {
      c.alive = false
      c.el.style.visibility = "hidden"
      for (let i = 0; i < 14; i++) bits.push({ x: c.x + Math.random() * c.w, y: c.y + Math.random() * c.h, vx: (Math.random() - 0.5) * 6, vy: -Math.random() * 6, life: 40 + Math.random() * 30, color: c.color, s: 2 + Math.random() * 2 })
      setScore(++kills)
    }

    const down = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase()
      if (k === "escape") return onExit()
      if (["arrowleft", "arrowright", "arrowup", "arrowdown", " ", "a", "d", "w", "s", "j", "x", "shift"].includes(k)) e.preventDefault()
      keys.add(k)
      if ((k === " " || k === "w") && p.ground) {
        if (keys.has("arrowdown") || keys.has("s")) p.drop = 12          // ↓ + jump: drop through the text
        else { p.vy = -JUMP; p.ground = false }
      }
    }
    const up = (e: KeyboardEvent) => keys.delete(e.key.toLowerCase())
    addEventListener("keydown", down); addEventListener("keyup", up)
    addEventListener("resize", resize)

    const step = () => {
      const left = keys.has("arrowleft") || keys.has("a"), right = keys.has("arrowright") || keys.has("d")
      const run = keys.has("shift"), fire = keys.has("j") || keys.has("x")
      const aimUp = keys.has("arrowup"), aimDown = keys.has("arrowdown") || keys.has("s"), moving = left !== right
      const aim: Aim = aimUp ? (moving ? "uf" : "u") : aimDown ? (moving || p.ground ? "df" : "d") : "f"
      const speed = run ? RUN : WALK
      p.vx = left === right ? p.vx * 0.7 : (right ? speed : -speed)
      if (left !== right) p.face = right ? 1 : -1
      if (p.float) { p.vy = 0; if (left || right || keys.has(" ")) { p.float = false } }
      else p.vy = Math.min(p.vy + G, 16)

      // move + land on the top edge of letters while falling
      const feetBefore = p.y + SH
      p.x = Math.max(0, Math.min(document.documentElement.clientWidth - SW, p.x + p.vx))   // free to roam the whole width, margins included
      p.y += p.vy
      p.ground = false
      if (p.drop > 0) p.drop--
      else if (p.vy >= 0) {
        const feet = p.y + SH, l = p.x + HB.x, r = l + HB.w
        for (let k = Math.floor(feetBefore / ROW) - 1; k <= Math.floor(feet / ROW) + 1; k++) for (const c of rows.get(k) ?? []) {
          if (c.alive && c.x < r && c.x + c.w > l && c.y >= feetBefore - 1 && c.y <= feet) { p.y = c.y - SH; p.vy = 0; p.ground = true; break }
        }
      }
      if (p.y > document.documentElement.scrollHeight) { cam = Math.max(0, document.documentElement.scrollHeight - innerHeight - 1); respawn() }   // fell off the page

      // camera: keep him between 25% and 60% of the screen height, easing toward that band
      const maxCam = document.documentElement.scrollHeight - innerHeight
      const sy = p.y - cam
      const target = sy > innerHeight * 0.6 ? p.y - innerHeight * 0.6 : sy < innerHeight * 0.25 ? p.y - innerHeight * 0.25 : cam
      cam = Math.max(0, Math.min(maxCam, cam + (target - cam) * (p.vy > 6 ? 0.25 : 0.12)))
      if (Math.round(cam) !== Math.round(scrollY)) { setByUs = Math.round(cam); window.scrollTo({ top: setByUs, behavior: "instant" as ScrollBehavior }) }

      // shooting
      if (p.cool > 0) p.cool--
      if (fire && p.cool === 0) {
        p.cool = run ? 6 : 8; p.flash = 3
        const a = AIM[aim], mx = p.face > 0 ? a.mx * PX : SW - a.mx * PX
        bullets.push({ x: p.x + mx, y: p.y + a.my * PX, vx: BULLET * a.vx * p.face, vy: BULLET * a.vy, life: 70 })
      }
      if (p.flash > 0) p.flash--
      for (let i = bullets.length - 1; i >= 0; i--) {
        const b = bullets[i]
        let hit = false
        for (let s = 0; s < 3 && !hit; s++) {             // sub-steps so fast bullets don't skip thin letters
          b.x += b.vx / 3; b.y += b.vy / 3
          for (const c of near(b.y)) if (c.alive && b.x >= c.x && b.x <= c.x + c.w && b.y >= c.y && b.y <= c.y + c.h) { destroy(c); hit = true; break }
        }
        if (hit || --b.life <= 0) bullets.splice(i, 1)
      }
      for (let i = bits.length - 1; i >= 0; i--) { const q = bits[i]; q.x += q.vx; q.y += q.vy; q.vy += 0.35; if (--q.life <= 0) bits.splice(i, 1) }


      // draw
      ctx.clearRect(0, 0, innerWidth, innerHeight)
      const ox = scrollX, oy = Math.round(cam)
      for (const q of bits) { ctx.globalAlpha = Math.min(1, q.life / 25); ctx.fillStyle = q.color; ctx.fillRect(q.x - ox, q.y - oy, q.s, q.s) }
      ctx.globalAlpha = 1
      for (const b of bullets) {
        ctx.fillStyle = "#ffd43b"; ctx.shadowColor = "#ffd43b"; ctx.shadowBlur = 8
        ctx.beginPath(); ctx.arc(b.x - ox, b.y - oy, 3, 0, Math.PI * 2); ctx.fill()
      }
      ctx.shadowBlur = 0
      p.t += Math.abs(p.vx) > 0.5 ? (run ? 0.3 : 0.18) : 0
      const legs = !p.ground ? LEGS.jump : Math.abs(p.vx) < 0.5 ? LEGS.idle : Math.floor(p.t) % 2 ? LEGS.walk1 : LEGS.walk2
      drawSprite(ctx, p.x - ox, p.y - oy, legs, p.face, aim, p.flash > 0)
      raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)

    return () => {
      cancelAnimationFrame(raf)
      removeEventListener("keydown", down); removeEventListener("keyup", up); removeEventListener("resize", resize); removeEventListener("scroll", onScroll)
      restore()
    }
  }, [onExit])

  return (
    <>
      <canvas ref={canvas} className="pointer-events-none fixed inset-0 z-50 h-screen w-screen" />
      <div data-no-game className="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 items-center gap-4 rounded-lg border border-border bg-card/90 px-4 py-2 text-[11px] text-muted-foreground backdrop-blur">
        <span className="text-primary">letters destroyed: {score}</span>
        <span>←→ move · shift run · space jump · J fire · hold ↑/↓ to aim (↓+J blasts the floor) · ↓+space drop</span>
        <button onClick={onExit} className="rounded border border-border px-2 py-0.5 text-foreground hover:border-primary hover:text-primary">exit (esc)</button>
      </div>
    </>
  )
}
