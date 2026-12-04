import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'

const words = (s, accent = false) => s.split(' ').map((w) => ({ w, accent }))

const BLOCKS = [
  [
    ...words('Teams lose hours to scattered tools and manual work.'),
    ...words('We engineer', true),
    ...words('custom software and AI workflows that turn that chaos into'),
    ...words('one reliable system.', true),
  ],
]

function Word({ t, progress, range }) {
  const opacity = useTransform(progress, range, [0.16, 1])
  return (
    <motion.span style={{ opacity }} className={t.accent ? 'text-brand' : undefined}>
      {t.w}{' '}
    </motion.span>
  )
}

const P = 'mx-auto max-w-7xl text-balance text-center font-display text-3xl font-normal leading-[1.3] tracking-tight sm:text-5xl lg:text-6xl'

export default function About() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  const totalWords = BLOCKS.reduce((sum, b) => sum + b.length, 0)
  let wordIndex = 0

  return (
    <section id="about" ref={ref} className={reduce ? 'px-6 py-16' : 'relative h-[160vh] px-6'}>
      <div className={reduce ? '' : 'sticky top-0 flex flex-col items-center pt-24 sm:pt-32'}>
        <p className="label text-center text-brand">A bit about us</p>
        <div className="relative mt-10 space-y-12 sm:mt-12 sm:space-y-14">
          {BLOCKS.map((toks, bi) => (
            <p key={bi} className={P}>
              {toks.map((t, wi) => {
                if (reduce) {
                  return (
                    <span key={wi} className={t.accent ? 'text-brand' : undefined}>
                      {t.w}{' '}
                    </span>
                  )
                }
                const start = (wordIndex++ / totalWords) * 0.85
                return <Word key={wi} t={t} progress={scrollYProgress} range={[start, start + 0.12]} />
              })}
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}
