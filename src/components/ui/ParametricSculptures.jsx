import { memo, useEffect, useRef } from 'react'

const W = 540
const H = 640

// Evaluate 3D parametric surface point (x, y, z)
function evalSurface(variant, u, v, t) {
  if (variant === 'left-fold') {
    const twist = u * 0.75 + Math.sin(u * 2 + t * 0.35) * 0.25
    const fold = Math.sin(u * 1.5 - v * 1.1) * 0.42
    const r = 1.18 + v * 0.48 * Math.cos(twist) + fold * 0.35
    const x = r * Math.cos(u) + Math.sin(v * 1.6) * 0.22
    const y = u * 0.58 - Math.PI * 0.58 + v * 0.44 * Math.sin(twist)
    const z = r * Math.sin(u) + Math.cos(u * 2 + v) * 0.28
    return [x, y, z]
  }

  const wave = Math.sin(u * 2.2 + t * 0.3) * 0.22 + Math.cos(v * 2.4) * 0.16
  const twist = u * 0.9 + v * 0.5
  const r = 1.05 + 0.52 * Math.cos(v * 1.4 + u * 0.5) + wave
  const x = r * Math.cos(twist) * 0.88
  const y = (u - Math.PI) * 0.72 + Math.sin(v * 1.8) * 0.24
  const z = r * Math.sin(twist) * 0.92 + Math.sin(u * 3 - v) * 0.18
  return [x, y, z]
}

// Rotate point in 3D and project to 2D
function project(p, rx, ry, scale, cx, cy) {
  const [x, y, z] = p
  const cy1 = Math.cos(ry)
  const sy1 = Math.sin(ry)
  const x1 = x * cy1 + z * sy1
  const z1 = -x * sy1 + z * cy1

  const cx1 = Math.cos(rx)
  const sx1 = Math.sin(rx)
  const y2 = y * cx1 - z1 * sx1
  const z2 = y * sx1 + z1 * cx1

  const fov = 4.2
  const persp = fov / (fov + z2 + 1.8)
  return [cx + x1 * scale * persp, cy + y2 * scale * persp, z2]
}

function ParametricSculpture({ variant, tone = 'emerald', className = '' }) {
  const cv = useRef(null)

  useEffect(() => {
    const canvas = cv.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = W * dpr
    canvas.height = H * dpr
    ctx.scale(dpr, dpr)

    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    let visible = true
    const t0 = performance.now()

    const U_STEPS = variant === 'left-fold' ? 34 : 38
    const V_STEPS = variant === 'left-fold' ? 14 : 16

    const render = (now) => {
      const t = reduce ? 0 : (now - t0) / 1000
      ctx.clearRect(0, 0, W, H)

      const rx = variant === 'left-fold' ? 0.38 + Math.sin(t * 0.18) * 0.08 : -0.28 + Math.cos(t * 0.16) * 0.07
      const ry = variant === 'left-fold' ? -0.45 + Math.cos(t * 0.14) * 0.12 : 0.52 + Math.sin(t * 0.15) * 0.12
      const scale = variant === 'left-fold' ? 155 : 168
      const cx = variant === 'left-fold' ? W * 0.5 : W * 0.66
      const cy = H * 0.5

      const grid = []
      for (let i = 0; i <= U_STEPS; i++) {
        const u = (i / U_STEPS) * Math.PI * 2
        const row = []
        for (let j = 0; j <= V_STEPS; j++) {
          const v = (j / V_STEPS) * 2 - 1
          const p3 = evalSurface(variant, u, v, t)
          row.push(project(p3, rx, ry, scale, cx, cy))
        }
        grid.push(row)
      }

      const drawSeg = (a, b, isPrimary) => {
        const zAvg = (a[2] + b[2]) * 0.5
        const light = Math.max(0, Math.min(1, 0.52 - zAvg * 0.34))

        if (tone === 'dark') {
          const alpha = (isPrimary ? 0.07 : 0.04) + light * (isPrimary ? 0.22 : 0.14)
          ctx.strokeStyle = `rgba(8, 12, 10, ${alpha.toFixed(3)})`
        } else {
          const alpha = (isPrimary ? 0.14 : 0.08) + light * (isPrimary ? 0.58 : 0.36)
          const r = Math.round(32 + light * 48)
          const g = Math.round(68 + light * 125)
          const bl = Math.round(50 + light * 86)
          ctx.strokeStyle = `rgba(${r}, ${g}, ${bl}, ${alpha.toFixed(3)})`
        }

        ctx.lineWidth = isPrimary ? 0.75 + light * 0.65 : 0.6 + light * 0.35
        ctx.beginPath()
        ctx.moveTo(a[0], a[1])
        ctx.lineTo(b[0], b[1])
        ctx.stroke()
      }

      for (let i = 0; i <= U_STEPS; i++) {
        for (let j = 0; j < V_STEPS; j++) {
          drawSeg(grid[i][j], grid[i][j + 1], false)
        }
      }
      for (let j = 0; j <= V_STEPS; j++) {
        const isEdge = j === 0 || j === V_STEPS || j === Math.floor(V_STEPS / 2)
        for (let i = 0; i < U_STEPS; i++) {
          drawSeg(grid[i][j], grid[i + 1][j], isEdge)
        }
      }
    }

    const tick = (now) => {
      if (visible) render(now)
      if (!reduce) raf = requestAnimationFrame(tick)
    }

    render(t0)
    if (!reduce) raf = requestAnimationFrame(tick)

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
    })
    io.observe(canvas)

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
    }
  }, [variant, tone])

  return (
    <canvas
      ref={cv}
      aria-hidden
      style={{ width: W, height: H }}
      className={`pointer-events-none select-none ${className}`}
    />
  )
}

export default memo(ParametricSculpture)
