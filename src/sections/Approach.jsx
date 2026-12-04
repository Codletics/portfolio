import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion'

const STEPS = [
  ['Discover', 'Understand the problem, identify requirements, and establish clear objectives.'],
  ['Architect', 'Design the system structure, select appropriate technologies, and establish a solid foundation.'],
  ['Engineer', 'Develop, test, refine, and optimize every component with precision.'],
  ['Evolve', 'Maintain, improve, and scale solutions as business requirements grow.'],
]

export default function Approach() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const [progress, setProgress] = useState(0)

  useMotionValueEvent(scrollYProgress, 'change', (v) => setProgress(v))
  useEffect(() => {
    setProgress(scrollYProgress.get())
  }, [scrollYProgress])

  return (
    <section
      id="approach"
      ref={ref}
      className={reduce ? 'border-y border-line bg-bg py-24' : 'relative h-[180vh] border-y border-line bg-bg'}
    >
      <div className={reduce ? 'mx-auto max-w-7xl px-6' : 'sticky top-0 mx-auto max-w-7xl px-6 pt-24 sm:pt-32'}>
        <p className="label">Our approach</p>
        <h2 className="mt-4 font-display text-2xl sm:text-3xl">Great Software Is Never Accidental.</h2>
        <div ref={ref} className="relative mt-16 grid gap-10 md:grid-cols-4 md:gap-6">
          <div aria-hidden className="absolute left-[5px] top-0 h-full w-px bg-line md:left-0 md:top-[5px] md:h-px md:w-full">
            <motion.div style={{ scaleY: scrollYProgress, transformOrigin: 'top' }} className="h-full w-full bg-brand md:hidden" />
            <motion.div style={{ scaleX: scrollYProgress, transformOrigin: 'left' }} className="hidden h-full w-full bg-brand md:block" />
          </div>
          {STEPS.map(([t, d], i) => {
            const threshold = i === 0 ? 0.02 : i / STEPS.length
            const reached = reduce || progress >= threshold
            return (
              <div key={t} className="relative pl-8 md:pl-0 md:pt-10">
                <span
                  className={`absolute left-0 top-1 h-[11px] w-[11px] rounded-full border transition-all duration-300 md:top-0 ${
                    reached
                      ? 'scale-125 border-brand bg-brand shadow-[0_0_12px_rgba(73,181,129,0.85)]'
                      : 'border-brand/50 bg-bg'
                  }`}
                />
                <p className="label text-brand">Stage {i + 1}</p>
                <h3 className="mt-2 text-xl font-medium">{t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-silver">{d}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
