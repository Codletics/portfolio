import { useEffect } from 'react'
import { motion, useAnimate, useInView, useReducedMotion } from 'framer-motion'
import { ArrowUpOutlined } from '@ant-design/icons'
import ParametricSculpture from '../ui/ParametricSculptures'

export default function Footer() {
  const reduce = useReducedMotion()
  const [scope, animate] = useAnimate()
  const inView = useInView(scope, { amount: 0.25 })

  const triggerStretch = () => {
    if (reduce || !scope.current) return
    animate(
      scope.current,
      {
        scaleX: [1, 1.06, 0.97, 1.025, 0.992, 1],
        scaleY: [1, 0.95, 1.025, 0.985, 1.006, 1],
      },
      {
        duration: 1.15,
        ease: 'easeInOut',
        times: [0, 0.25, 0.5, 0.72, 0.88, 1],
      }
    )
  }

  useEffect(() => {
    if (!inView) return
    triggerStretch()
  }, [inView])
  return (
    <footer className="relative overflow-hidden bg-brand text-bg">
      <div className="pointer-events-none absolute -left-24 -top-12 hidden sm:block md:-left-16 lg:-left-8">
        <ParametricSculpture variant="left-fold" tone="dark" className="h-[440px] w-auto md:h-[520px]" />
      </div>
      <div className="pointer-events-none absolute -right-24 -bottom-16 hidden sm:block md:-right-16 lg:-right-8">
        <ParametricSculpture variant="right-flow" tone="dark" className="h-[460px] w-auto md:h-[540px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 pt-12 pb-0">
        {/* Top row: headline + pill CTA on left, Connect + Email + Legal on right */}
        <div className="grid gap-8 md:grid-cols-[1.2fr_auto] md:gap-12">
          <div className="flex flex-col justify-between">
            <div>
              <h2 className="font-display text-3xl font-bold leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl">
                Building What Moves
                <br />
                You Forward.
              </h2>
              <a
                href="#contact"
                className="group mt-6 inline-flex items-center gap-3 rounded-full bg-bg py-1.5 pl-5 pr-1.5 text-sm font-medium text-ink transition-transform hover:scale-[1.02]"
              >
                <span>Let&apos;s Talk</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand text-bg transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpOutlined rotate={45} style={{ fontSize: 13 }} />
                </span>
              </a>
            </div>

            <p className="mt-8 hidden text-xs text-bg/70 md:block">© Copyright {new Date().getFullYear()} - CODLETICS</p>
          </div>

          <div className="grid grid-cols-2 gap-6 text-sm md:block md:space-y-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-bg/65">Connect</p>
              <ul className="mt-3 flex items-center gap-5 font-medium">
                <li>
                  <a
                    href="https://www.linkedin.com/company/codletics"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition-opacity hover:opacity-65"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpOutlined rotate={45} style={{ fontSize: 11 }} className="opacity-70" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://x.com/codletics"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition-opacity hover:opacity-65"
                  >
                    <span>X</span>
                    <ArrowUpOutlined rotate={45} style={{ fontSize: 11 }} className="opacity-70" />
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-bg/65">Email us</p>
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=codletics@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 whitespace-nowrap font-medium transition-opacity hover:opacity-65"
              >
                <span>codletics@gmail.com</span>
                <ArrowUpOutlined rotate={45} style={{ fontSize: 11 }} className="opacity-70" />
              </a>
            </div>

            <div className="col-span-2 flex items-center justify-between gap-3 whitespace-nowrap pt-1 text-xs font-medium text-bg/80 md:col-span-1 md:justify-start md:gap-5">
              <div className="flex items-center gap-3 md:gap-5">
                <a href="/terms" className="transition-opacity hover:opacity-65">
                  Terms of Service
                </a>
                <span aria-hidden className="text-bg/40">·</span>
                <a href="/privacy" className="transition-opacity hover:opacity-65">
                  Privacy Policy
                </a>
              </div>
              <span className="text-[10px] font-normal text-bg/70 md:hidden">© {new Date().getFullYear()} CODLETICS</span>
            </div>
          </div>
        </div>

        {/* Stretchy full-width site name */}
        <motion.div
          ref={scope}
          onClick={triggerStretch}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault()
              triggerStretch()
            }
          }}
          role="button"
          tabIndex={0}
          aria-label="CODLETICS — click to stretch"
          className="mt-0 cursor-pointer select-none pt-0 focus-visible:outline-bg"
          style={{ transformOrigin: 'center bottom' }}
        >
          <svg
            viewBox="0 0 1000 260"
            className="block h-auto w-full"
            role="img"
            aria-label="CODLETICS"
          >
            <text
              x="500"
              y="245"
              textAnchor="middle"
              textLength="992"
              lengthAdjust="spacingAndGlyphs"
              fill="currentColor"
              className="font-display font-black uppercase tracking-tight"
              style={{ fontSize: '148px', transform: 'scaleY(1.8)', transformOrigin: '50% 245px' }}
            >
              CODLETICS
            </text>
          </svg>
        </motion.div>
      </div>
    </footer>
  )
}
