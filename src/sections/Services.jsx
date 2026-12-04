import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import {
  ArrowUpOutlined,
  CodeOutlined,
  ClusterOutlined,
  GlobalOutlined,
  BlockOutlined,
  LayoutOutlined,
  ApartmentOutlined,
} from '@ant-design/icons'

const ITEMS = [
  { icon: CodeOutlined, title: ['Custom Software', 'Development'], text: 'Purpose-built software engineered around your business logic, operational requirements, and long-term objectives.' },
  { icon: GlobalOutlined, title: ['Web Application', 'Development'], text: 'High-performance web applications designed for seamless experiences, efficient workflows, and scalable growth.' },
  { icon: ClusterOutlined, title: ['AI & Intelligent', 'Systems'], text: 'Intelligent applications, AI-powered workflows, and agent-based systems that make software more capable.' },
  { icon: BlockOutlined, title: ['Backend & API', 'Engineering'], text: 'Reliable backend architectures, secure APIs, database systems, and integrations engineered for consistency and performance.' },
  { icon: LayoutOutlined, title: ['UI/UX & Product', 'Engineering'], text: 'Thoughtfully designed digital experiences that balance visual clarity, usability, functionality, and product requirements.' },
  { icon: ApartmentOutlined, title: ['System Integration', '& Automation'], text: 'Connected systems and intelligent workflows that eliminate repetitive processes, streamline operations, and improve efficiency.' },
]

function build(W, H, start, turns, end) {
  const pts = [start, ...turns, end]
  const S = [{ x: start.x, y: start.y, l: 0 }]
  let d = `M${start.x} ${start.y}`
  let l = 0
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i]
    const b = pts[i + 1]
    const m = (a.y + b.y) / 2
    d += `C${a.x} ${m} ${b.x} ${m} ${b.x} ${b.y}`
    let px = a.x
    let py = a.y
    for (let s = 1; s <= 120; s++) {
      const t = s / 120
      const u = 1 - t
      const x = u * u * u * a.x + 3 * u * u * t * a.x + 3 * u * t * t * b.x + t * t * t * b.x
      const y = u * u * u * a.y + 3 * u * u * t * m + 3 * u * t * t * m + t * t * t * b.y
      l += Math.hypot(x - px, y - py)
      px = x
      py = y
      S.push({ x, y, l })
    }
  }
  return { W, H, d, turns, S, L: l }
}

function at(g, y) {
  const S = g.S
  if (y <= S[0].y) return S[0]
  if (y >= S[S.length - 1].y) return S[S.length - 1]
  let lo = 0
  let hi = S.length - 1
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1
    if (S[mid].y <= y) lo = mid
    else hi = mid
  }
  const a = S[lo]
  const b = S[hi]
  const k = (y - a.y) / (b.y - a.y || 1)
  return { x: a.x + (b.x - a.x) * k, y, l: a.l + (b.l - a.l) * k }
}

const GAP = 250
const DESK = build(
  1000,
  120 + GAP * 5 + 160,
  { x: 500, y: 0 },
  ITEMS.map((_, i) => ({ x: i % 2 ? 740 : 260, y: 120 + GAP * i })),
  { x: 500, y: 120 + GAP * 5 + 160 }
)

const ROW = 265
const MOB = build(
  80,
  ROW * 6 + 32,
  { x: 40, y: 0 },
  ITEMS.map((_, i) => ({ x: i % 2 ? 60 : 20, y: 32 + ROW * i })),
  { x: 40, y: ROW * 6 + 32 }
)

function useWide() {
  const q = '(min-width:1024px)'
  const [w, setW] = useState(() => typeof matchMedia !== 'undefined' && matchMedia(q).matches)
  useEffect(() => {
    const m = matchMedia(q)
    const f = () => setW(m.matches)
    f()
    m.addEventListener('change', f)
    return () => m.removeEventListener('change', f)
  }, [])
  return w
}

function ServiceCard({ i, mode, align, part = 'all' }) {
  const it = ITEMS[i]
  const Icon = it.icon
  const now = mode === 'now'
  const done = mode === 'done'
  const revealed = now || done
  const right = align === 'right'
  const showHeader = part === 'all' || part === 'header'
  const showDetail = part === 'all' || part === 'detail'

  if (part === 'detail') {
    return (
      <div className={right ? 'text-right' : 'text-left'}>
        <div
          className={`overflow-hidden transition-all duration-500 ease-out ${revealed ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'
            }`}
        >
          <p
            className={`max-w-[260px] text-xs leading-relaxed transition-colors duration-300 ${right ? 'ml-auto' : ''} ${now ? 'text-silver' : 'text-muted'
              }`}
          >
            {it.text}
          </p>
        </div>

        <div
          className={`overflow-hidden transition-all duration-500 ease-out delay-100 ${revealed ? 'mt-2.5 max-h-10 opacity-100' : 'mt-0 max-h-0 opacity-0'
            }`}
        >
          <a
            href="#contact"
            aria-label={`Discuss ${it.title.join(' ')}`}
            className={`group inline-flex items-center gap-1 text-sm transition-colors duration-300 hover:text-ink ${now ? 'text-brand' : 'text-muted'
              }`}
          >
            Discuss this
            <ArrowUpOutlined
              rotate={45}
              style={{ fontSize: 13 }}
              aria-hidden
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </div>
      </div>
    )
  }

  return (
    <div className={`flex items-start gap-3.5 ${right ? 'flex-row-reverse text-right' : ''}`}>
      {/* Icon — always visible */}
      {showHeader && (
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border transition-all duration-500 ${now
            ? 'border-brand bg-brand/15'
            : done
              ? 'border-brand/40 bg-brand/5'
              : 'border-line bg-surface'
            }`}
        >
          <Icon
            style={{ fontSize: 18 }}
            className={`transition-colors duration-300 ${now ? 'text-brand' : done ? 'text-brand/60' : 'text-muted'}`}
          />
        </div>
      )}

      <div className="min-w-0">
        {/* Title — always visible */}
        {showHeader && (
          <h3
            className={`font-display text-base leading-snug transition-colors duration-300 xl:text-lg ${now ? 'text-ink' : done ? 'text-silver' : 'text-muted'
              }`}
          >
            <span className="block">{it.title[0]}</span>
            <span
              className={`block font-display transition-colors duration-300 ${now ? 'text-brand' : done ? 'text-brand/50' : 'text-muted'
                }`}
            >
              {it.title[1]}
            </span>
          </h3>
        )}

        {/* Description — hidden before scroll */}
        {showDetail && (
          <>
            <div
              className={`overflow-hidden transition-all duration-500 ease-out ${revealed ? 'mt-2.5 max-h-40 opacity-100' : 'mt-0 max-h-0 opacity-0'
                }`}
            >
              <p
                className={`max-w-[260px] text-xs leading-relaxed transition-colors duration-300 ${right ? 'ml-auto' : ''} ${now ? 'text-silver' : 'text-muted'
                  }`}
              >
                {it.text}
              </p>
            </div>

            {/* Link — hidden before scroll */}
            <div
              className={`overflow-hidden transition-all duration-500 ease-out delay-100 ${revealed ? 'mt-3 max-h-10 opacity-100' : 'mt-0 max-h-0 opacity-0'
                }`}
            >
              <a
                href="#contact"
                aria-label={`Discuss ${it.title.join(' ')}`}
                className={`group inline-flex items-center gap-1 text-sm transition-colors duration-300 hover:text-ink ${now ? 'text-brand' : 'text-muted'
                  }`}
              >
                Discuss this
                <ArrowUpOutlined
                  rotate={45}
                  style={{ fontSize: 13 }}
                  aria-hidden
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

function Ribbon({ wide, reduce }) {
  const geo = wide ? DESK : MOB
  const { W, H } = geo
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] })
  const p = useTransform(scrollYProgress, (v) => (reduce ? 1 : v))
  const drawn = useTransform(p, (v) => at(geo, v * H).l / geo.L)
  const hx = useTransform(p, (v) => `${(at(geo, v * H).x / W) * 100}%`)
  const hy = useTransform(p, (v) => `${v * 100}%`)
  const [active, setActive] = useState(-1)
  const sync = (v) => {
    let a = -1
    geo.turns.forEach((t, i) => {
      if (t.y <= v * H + 24) a = i
    })
    setActive(a)
  }
  useMotionValueEvent(p, 'change', sync)
  useEffect(() => {
    sync(p.get())
  }, []) // eslint-disable-line
  const mode = (i) => (reduce ? 'done' : i === active ? 'now' : i < active ? 'done' : 'up')
  const sw = wide ? 4 : 3

  const art = (
    <>
      <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full overflow-visible" aria-hidden>
        <path d={geo.d} fill="none" strokeWidth={sw} strokeLinecap="round" className="stroke-forest" />
        <motion.path d={geo.d} fill="none" strokeWidth={sw + 1} strokeLinecap="round" className="stroke-brand" style={{ pathLength: drawn }} />
        {geo.turns.map((t, i) => {
          const m = mode(i)
          const r = wide ? 8 : 6
          return (
            <g key={i}>
              <rect
                x={t.x - r * 2}
                y={t.y - r * 2}
                width={r * 4}
                height={r * 4}
                rx={2}
                fill="none"
                strokeWidth={1.25}
                className={`stroke-brand transition-opacity duration-300 ${m === 'now' ? 'opacity-60' : 'opacity-0'}`}
              />
              <rect
                x={t.x - r}
                y={t.y - r}
                width={r * 2}
                height={r * 2}
                rx={1.5}
                strokeWidth={sw}
                className={`transition-colors duration-300 ${m === 'up' ? 'fill-bg stroke-deep' : 'fill-brand stroke-brand'}`}
              />
            </g>
          )
        })}
      </svg>
      {!reduce && (
        <motion.span
          aria-hidden
          style={{ left: hx, top: hy }}
          className="absolute z-10 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-[2px] bg-brand ring-4 ring-bg"
        />
      )}
    </>
  )

  if (wide) {
    return (
      <div ref={ref} className="relative mx-auto w-full" style={{ aspectRatio: `${W}/${H}` }}>
        {art}
        {geo.turns.map((t, i) => {
          const right = i % 2 === 1
          const pos = right
            ? { right: `${(1 - t.x / W) * 100}%`, marginRight: 48 }
            : { left: `${(t.x / W) * 100}%`, marginLeft: 48 }
          const oppPos = right
            ? { left: `${(t.x / W) * 100}%`, marginLeft: 48 }
            : { right: `${(1 - t.x / W) * 100}%`, marginRight: 48 }
          return (
            <div key={i}>
              <div className="absolute w-[280px] -translate-y-1/2" style={{ top: `${(t.y / H) * 100}%`, ...pos }}>
                <ServiceCard i={i} mode={mode(i)} align={right ? 'right' : 'left'} part="header" />
              </div>
              <div className="absolute w-[260px] -translate-y-1/2" style={{ top: `${(t.y / H) * 100}%`, ...oppPos }}>
                <ServiceCard i={i} mode={mode(i)} align={right ? 'left' : 'right'} part="detail" />
              </div>
            </div>
          )
        })}
      </div>
    )
  }

  return (
    <div ref={ref} className="relative flex gap-6" style={{ height: H }}>
      <div className="relative w-20 shrink-0">{art}</div>
      <ol className="min-w-0 flex-1">
        {ITEMS.map((_, i) => (
          <li key={i} className="overflow-hidden" style={{ height: ROW, paddingTop: 18 }}>
            <ServiceCard i={i} mode={mode(i)} align="left" />
          </li>
        ))}
      </ol>
    </div>
  )
}

export default function Services() {
  const wide = useWide()
  const reduce = useReducedMotion() ?? false
  return (
    <section id="services" className="mx-auto max-w-7xl px-6 py-20">
      <p className="label">Our Services</p>
      <h2 className="mt-4 max-w-2xl font-display text-2xl leading-snug sm:text-3xl">Technology, Engineered with Purpose.</h2>
      <p className="mt-5 max-w-lg text-silver">From intelligent applications to dependable infrastructure, we bring ideas together through thoughtful engineering.</p>
      <div className="mt-14">
        <Ribbon key={wide ? 'wide' : 'narrow'} wide={wide} reduce={reduce} />
      </div>
    </section>
  )
}
