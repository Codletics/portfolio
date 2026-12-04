import { useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

const ICONS = {
  React:
    '<svg viewBox="0 0 24 24"><g fill="none" stroke="#61dafb" stroke-width="1.2"><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/></g><circle cx="12" cy="12" r="1.8" fill="#61dafb"/></svg>',
  TypeScript:
    '<svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="3" fill="#3178c6"/><text x="12.5" y="16.8" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="10" font-weight="700" fill="#fff">TS</text></svg>',
  'Vue.js':
    '<svg viewBox="0 0 24 24"><path d="M2 4h4.6L12 13.4 17.4 4H22L12 21z" fill="#41b883"/><path d="M6.6 4h3.6L12 7.2 13.8 4h3.6L12 13.4z" fill="#35495e"/></svg>',
  Flutter:
    '<svg viewBox="0 0 24 24"><path d="M14 2 4.5 11.5l3 3L20 2z" fill="#54c5f8"/><path d="M14 11.2 9.8 15.4l4.2 4.2H19.8l-4.2-4.2 4.2-4.2z" fill="#29a3e8"/></svg>',
  'Next.js':
    '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="none" stroke="#fff" stroke-width="1.4"/><path d="M8.6 16.2V8l7 9.2V8" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  Python:
    '<svg viewBox="0 0 24 24"><path d="M12 2.5c-4 0-4 1.6-4 3.1v2.2h4v1H6.6C4.6 8.8 3 10.3 3 12.8s1.2 3.9 3 3.9h1.6v-2.4c0-1.6 1.4-3 3-3h3.8c1.4 0 2.6-1.1 2.6-2.5V5.6c0-1.5-1.9-3.1-5-3.1z" fill="#3776ab"/><path d="M12 21.5c4 0 4-1.6 4-3.1v-2.2h-4v-1h5.4c2 0 3.6-1.5 3.6-4s-1.2-3.9-3-3.9h-1.6v2.4c0 1.6-1.4 3-3 3H9.6c-1.4 0-2.6 1.1-2.6 2.5v3.2c0 1.5 1.9 3.1 5 3.1z" fill="#ffd43b"/><circle cx="9.6" cy="4.9" r=".9" fill="#fff"/><circle cx="14.4" cy="19.1" r=".9" fill="#fff"/></svg>',
  Go:
    '<svg viewBox="0 0 24 24"><g fill="#00add8"><rect x="1.5" y="9" width="6" height="1.6" rx=".8"/><rect x="3" y="12.2" width="4.6" height="1.6" rx=".8"/><rect x="1.5" y="15.4" width="6" height="1.6" rx=".8"/><rect x="9" y="6.5" width="13" height="11" rx="5.5"/></g><circle cx="15" cy="11.6" r="1.7" fill="#fff"/><circle cx="19" cy="11.6" r="1.7" fill="#fff"/><circle cx="15.3" cy="11.6" r=".7" fill="#0a2530"/><circle cx="19.3" cy="11.6" r=".7" fill="#0a2530"/></svg>',
  Rust:
    '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.4" fill="none" stroke="#f74c00" stroke-width="2.6" stroke-dasharray="2.3 2.2"/><circle cx="12" cy="12" r="6.6" fill="none" stroke="#f74c00" stroke-width="1.6"/><circle cx="12" cy="12" r="1.9" fill="#f74c00"/></svg>',
}

const CHIP_DEFS = [
  { name: 'Vue.js', ring: 1, phase: 5.35 },
  { name: 'Flutter', ring: 1, phase: 0.55 },
  { name: 'React', ring: 2, phase: 3.85 },
  { name: 'TypeScript', ring: 2, phase: 5.15 },
  { name: 'Next.js', ring: 2, phase: 2.55 },
  { name: 'Rust', ring: 3, phase: 5.45 },
  { name: 'Python', ring: 3, phase: 1.95 },
  { name: 'Go', ring: 3, phase: 2.75 },
]

const DOT_DEFS = [
  { ring: 1, phase: 2.9, t: 0, mul: 1.2 },
  { ring: 1, phase: 4.1, t: 1, mul: 0.9 },
  { ring: 2, phase: 0.4, t: 0, mul: 1.1 },
  { ring: 2, phase: 1.5, t: 1, mul: 1.3 },
  { ring: 3, phase: 3.9, t: 0, mul: 0.8 },
  { ring: 3, phase: 0.2, t: 1, mul: 1.0 },
]

const TAU = Math.PI * 2
const OMEGA = [-TAU / 60, -TAU / 85, -TAU / 120, -TAU / 170]
const FRAC = [0.19, 0.4, 0.68, 1]

export default function StackOrbit() {
  const sceneRef = useRef(null)
  const ringGroupRef = useRef(null)
  const bodiesRef = useRef(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    const scene = sceneRef.current
    const ringGroup = ringGroupRef.current
    const bodies = bodiesRef.current
    if (!scene || !ringGroup || !bodies) return

    const ringEls = ringGroup.querySelectorAll('ellipse')
    let target = 1

    const chips = CHIP_DEFS.map((d) => {
      const el = document.createElement('div')
      el.className =
        'absolute left-0 top-0 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-medium text-ink select-none whitespace-nowrap will-change-transform sm:gap-2.5 sm:px-3.5 sm:py-2 sm:text-[13px]'
      el.innerHTML = `${ICONS[d.name]}<span>${d.name}</span>`
      const svg = el.querySelector('svg')
      if (svg) {
        svg.style.width = '18px'
        svg.style.height = '18px'
        svg.style.flex = 'none'
        svg.style.display = 'block'
      }
      bodies.appendChild(el)
      const onEnter = () => { target = 0.12 }
      const onLeave = () => { target = 1 }
      el.addEventListener('pointerenter', onEnter)
      el.addEventListener('pointerleave', onLeave)
      return { el, ring: d.ring, phase: d.phase, onEnter, onLeave }
    })

    const dots = DOT_DEFS.map((d) => {
      const el = document.createElement('div')
      el.className = `absolute left-0 top-0 h-[3px] w-[3px] -ml-[1.5px] -mt-[1.5px] rounded-full will-change-transform ${d.t ? 'bg-brand' : 'bg-ink/55'
        }`
      bodies.appendChild(el)
      return { el, ring: d.ring, phase: d.phase, mul: d.mul }
    })

    let W = 0
    let H = 0
    let cx = 0
    let cy = 0
    let tilt = 0
    let chipK = 1
    let radii = []
    let tiltDeg = -14

    function layout() {
      W = scene.clientWidth
      H = scene.clientHeight
      cx = W / 2
      cy = H / 2
      const narrow = W < 500
      const outer = Math.min(W * (narrow ? 0.42 : 0.43), 520)
      const ratio = narrow ? 0.72 : 0.58
      tiltDeg = narrow ? -10 : -14
      tilt = (tiltDeg * Math.PI) / 180
      chipK = narrow ? 0.88 : 1
      radii = FRAC.map((f) => {
        const rx = outer * f
        const ry = Math.min(rx * ratio, H * 0.42 * f)
        return { rx, ry }
      })
      ringGroup.setAttribute('transform', `translate(${cx} ${cy}) rotate(${tiltDeg})`)
      ringEls.forEach((e, i) => {
        e.setAttribute('rx', radii[i].rx)
        e.setAttribute('ry', radii[i].ry)
      })
    }

    function place(item, a, isChip) {
      const cosT = Math.cos(tilt)
      const sinT = Math.sin(tilt)
      const r = radii[item.ring]
      if (!r) return
      const x = r.rx * Math.cos(a)
      const y = r.ry * Math.sin(a)
      const X = cx + x * cosT - y * sinT
      const Y = cy + x * sinT + y * cosT
      const k = (Math.sin(a) + 1) / 2
      if (isChip) {
        const s = (0.8 + 0.28 * k) * chipK
        item.el.style.transform = `translate3d(${X.toFixed(2)}px,${Y.toFixed(2)}px,0) translate(-50%,-50%) scale(${s.toFixed(3)})`
        item.el.style.opacity = (0.55 + 0.45 * k).toFixed(3)
        item.el.style.zIndex = k > 0.5 ? '30' : '10'
      } else {
        item.el.style.transform = `translate3d(${X.toFixed(2)}px,${Y.toFixed(2)}px,0)`
        item.el.style.opacity = (0.25 + 0.75 * k).toFixed(3)
        item.el.style.zIndex = k > 0.5 ? '30' : '10'
      }
    }

    let t = 0
    let speed = 1
    let last = 0
    let rafId = 0
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

    function render() {
      for (let i = 0; i < chips.length; i++) {
        place(chips[i], chips[i].phase + OMEGA[chips[i].ring] * t, true)
      }
      for (let j = 0; j < dots.length; j++) {
        place(dots[j], dots[j].phase + OMEGA[dots[j].ring] * dots[j].mul * t, false)
      }
    }

    function frame(now) {
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0
      last = now
      speed += (target - speed) * (1 - Math.exp(-dt * 5))
      t += dt * speed * 1.25
      render()
      rafId = requestAnimationFrame(frame)
    }

    layout()
    render()

    const ro = window.ResizeObserver
      ? new ResizeObserver(() => {
        layout()
        render()
      })
      : null
    ro?.observe(scene)

    if (!reduce) rafId = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(rafId)
      ro?.disconnect()
      chips.forEach((c) => {
        c.el.removeEventListener('pointerenter', c.onEnter)
        c.el.removeEventListener('pointerleave', c.onLeave)
        c.el.remove()
      })
      dots.forEach((d) => d.el.remove())
    }
  }, [])

  return (
    <div
      ref={sceneRef}
      className="relative h-[460px] w-full overflow-visible sm:h-[520px]"
      aria-label="Languages and frameworks orbiting Codletics"
    >
      <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
        <g ref={ringGroupRef}>
          <ellipse fill="none" stroke="none" />
          <ellipse fill="none" stroke="rgba(255, 255, 255, 0.09)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          <ellipse fill="none" stroke="rgba(255, 255, 255, 0.09)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          <ellipse
            fill="none"
            stroke="rgba(255, 255, 255, 0.09)"
            strokeWidth="1"
            strokeDasharray="2 5"
            vectorEffect="non-scaling-stroke"
          />
        </g>
      </svg>

      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 z-20 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-brand/40 bg-bg p-3 shadow-[0_0_56px_rgba(73,181,129,0.22),inset_0_0_20px_rgba(73,181,129,0.08)] sm:h-20 sm:w-20"
      >
        <motion.img
          src="/brand/logo-icon.png"
          alt=""
          animate={reduce ? undefined : { y: [-3, 3, -3] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
          className="h-full w-full object-contain"
        />
      </div>

      <div ref={bodiesRef} />
    </div>
  )
}
