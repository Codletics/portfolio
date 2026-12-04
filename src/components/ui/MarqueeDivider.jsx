import { memo, useEffect, useRef } from 'react'

const UNIT = 'BUILD INTELLIGENT SYSTEMS \u2022 '
const REPEATED = Array(10).fill(UNIT).join('')

function MarqueeDivider() {
  const pathRef = useRef(null)

  useEffect(() => {
    const el = pathRef.current
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    let offset = 0
    let last = performance.now()
    const totalLen = el.getComputedTextLength()
    const unitLen = totalLen / 10 || 360

    const tick = (now) => {
      const dt = (now - last) / 1000
      last = now
      offset -= dt * 55
      if (offset <= -unitLen) offset += unitLen
      el.setAttribute('startOffset', `${offset}px`)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <div className="relative z-30 -mt-20 overflow-hidden sm:-mt-28">
      <svg
        viewBox="0 0 1440 190"
        preserveAspectRatio="none"
        className="block h-[120px] w-full sm:h-[160px] lg:h-[190px]"
        aria-label="Build Intelligent Systems"
      >
        <defs>
          <path id="ribbon-arc-path" d="M -40,156 Q 760,22 1480,62" />
        </defs>
        <path d="M -40,182 Q 760,48 1480,88 L 1480,190 L -40,190 Z" fill="#080808" />
        <path d="M -40,122 Q 760,-12 1480,28 L 1480,88 Q 760,48 -40,182 Z" fill="#48B078" />
        <text
          fill="#080808"
          className="font-display text-[17px] uppercase tracking-[0.14em] sm:text-[19px]"
          dominantBaseline="central"
        >
          <textPath ref={pathRef} href="#ribbon-arc-path" startOffset="0px">
            {REPEATED}
          </textPath>
        </text>
      </svg>
    </div>
  )
}

export default memo(MarqueeDivider)
