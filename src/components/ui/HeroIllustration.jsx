import { memo, useEffect, useRef } from 'react'

/* Frame animation for the hero illustration.
   The 11 supplied images are the keyframes (frames 00, 04, 08 ... of this sequence, untouched).
   Between each pair there are 3 in-between poses made by tracking how the pixels move
   (optical flow), so the people and the chip travel instead of ghosting.
   The last frame flows back into the first, so the loop has no seam.
   One clock drives everything: the position inside the cycle decides which two
   neighbouring frames are shown and how far they are blended. */
const FRAMES = Array.from({ length: 79 }, (_, i) => `/hero/${String(i + 1).padStart(3, '0')}.webp`)
const CYCLE = 4000 // ms for the full loop (within the 3 to 4 second brief)
const W = 1280
const H = 720

function HeroIllustration({ className = '' }) {
  const cv = useRef(null)

  useEffect(() => {
    const canvas = cv.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const imgs = FRAMES.map((src) => {
      const im = new Image()
      im.decoding = 'async'
      im.src = src
      return im
    })
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    let visible = true
    let t0 = 0
    let ready = false

    const draw = (ms) => {
      const n = imgs.length
      const p = ((((ms % CYCLE) + CYCLE) % CYCLE) / CYCLE) * n
      const i = Math.floor(p) % n
      const j = (i + 1) % n
      const w = p - Math.floor(p)
      const a = imgs[i]
      const b = imgs[j]

      if (!ready) {
        ready = imgs.every((m) => m.complete && m.naturalWidth > 0)
        if (!imgs[0].complete || !imgs[0].naturalWidth) return
        ctx.clearRect(0, 0, W, H)
        ctx.globalCompositeOperation = 'source-over'
        ctx.globalAlpha = 1
        ctx.drawImage(imgs[0], 0, 0, W, H)
        t0 = 0
        return
      }

      ctx.clearRect(0, 0, W, H)
      ctx.globalCompositeOperation = 'source-over'
      ctx.globalAlpha = 1 - w
      ctx.drawImage(a, 0, 0, W, H)
      if (w > 0) {
        ctx.globalCompositeOperation = 'lighter'
        ctx.globalAlpha = w
        ctx.drawImage(b, 0, 0, W, H)
      }
    }

    const tick = (now) => {
      if (!t0) t0 = now
      if (visible) draw(now - t0)
      raf = requestAnimationFrame(tick)
    }

    if (reduce) imgs[0].onload = () => draw(0)
    else raf = requestAnimationFrame(tick)

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
    })
    io.observe(canvas)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
    }
  }, [])

  return (
    <canvas
      ref={cv}
      width={W}
      height={H}
      role="img"
      aria-label="Isometric illustration of a database, API, interface and code chip being assembled into one system"
      className={`h-auto w-full ${className}`}
    />
  )
}

export default memo(HeroIllustration)
