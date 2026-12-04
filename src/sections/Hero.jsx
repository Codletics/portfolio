import { motion, useReducedMotion } from 'framer-motion'
import HeroIllustration from '../components/ui/HeroIllustration'
import ParametricSculpture from '../components/ui/ParametricSculptures'

export default function Hero() {
  const reduce = useReducedMotion()

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-36px)] flex-col items-center justify-center overflow-hidden px-6 pt-16 pb-16"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[56%] h-[24rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#43B581]/10 blur-[140px]"
      />

      <div className="pointer-events-none absolute -left-44 top-[18%] z-20 hidden sm:block md:-left-36 lg:-left-28">
        <ParametricSculpture variant="left-fold" className="h-[460px] w-auto -scale-x-100 md:h-[540px] lg:h-[620px]" />
      </div>

      <div className="pointer-events-none absolute -right-24 top-[8%] z-20 hidden sm:block md:-right-16 lg:-right-6">
        <ParametricSculpture variant="right-flow" className="h-[480px] w-auto md:h-[560px] lg:h-[640px]" />
      </div>

      <motion.h1
        initial={reduce ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 text-center font-display text-2xl font-normal leading-[1.15] tracking-tight text-ink sm:text-3xl md:text-4xl lg:text-5xl"
        style={{ fontFamily: "'Michroma', sans-serif" }}
      >
        Technology<br />
        With a<br />
        <span className="text-[#43B581]">Purpose</span>
      </motion.h1>

      <motion.div
        initial={reduce ? false : { opacity: 0, scale: 0.98 }}
        animate={reduce ? { opacity: 1 } : { opacity: 1, scale: 1, y: [0, -6, 0] }}
        transition={{
          opacity: { duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] },
          scale: { duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] },
          y: { duration: 6.5, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="relative z-0 mt-6 w-full max-w-md sm:mt-8 sm:max-w-lg lg:max-w-xl"
      >
        <HeroIllustration />
      </motion.div>
    </section>
  )
}
