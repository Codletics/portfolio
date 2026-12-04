import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import StackOrbit from '../components/ui/StackOrbit'

const FAQS = [
  {
    q: 'What exactly is Codletics?',
    a: "We're a technology-driven team turning ideas into digital experiences. From websites to custom software and digital solutions, we build things with purpose — because technology should do more than just look good.",
  },
  {
    q: 'What services does Codletics offer?',
    a: 'A little bit of everything that makes businesses thrive digitally. We work on web development, custom software, UI/UX design, and business automation. Think of us as your digital Swiss Army knife.',
  },
  {
    q: 'Can Codletics build a website from scratch?',
    a: "Absolutely! No copy-paste magic or one-size-fits-all templates. We take your vision, add the right technology, and engineer a website that's uniquely yours.",
  },
  {
    q: 'Can Codletics automate my business processes?',
    a: 'Why spend hours doing something a machine can handle in seconds? We create automation solutions that streamline workflows, eliminate repetitive tasks, and give you more time to focus on growing your business.',
  },
  {
    q: 'Does Codletics offer UI/UX design services?',
    a: "Definitely! We believe great design isn't just about looking pretty. It's about making things feel effortless. We create intuitive, visually engaging interfaces that make every interaction count.",
  },
  {
    q: 'Can you help improve my existing website or digital presence?',
    a: 'Of course! Not everything needs to be rebuilt from scratch. We can help improve performance, refresh the design, enhance functionality, and make your existing digital presence work harder.',
  },
  {
    q: 'Do you develop custom software and web applications?',
    a: "Yes! If your idea doesn't fit into an ordinary box, that's where things get interesting. We develop tailored applications around your business needs, workflows, and goals.",
  },
  {
    q: 'Will my website work across all devices?',
    a: "Absolutely. Your website shouldn't need a desktop to have a personality. We build responsive experiences that look and work great on phones, tablets, and desktops.",
  },
  {
    q: 'How much does a project cost, and how long will it take?',
    a: "There's no universal price tag or stopwatch for a good idea. It depends on the project's complexity, features, and requirements. Share your vision, and we'll provide a realistic estimate and timeline.",
  },
  {
    q: 'How do I get started with Codletics?',
    a: "Easy. Bring us your idea, big or small. Tell us what you're trying to achieve, and we'll figure out the technology, strategy, and next steps together. The first step is just a conversation.",
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" className="mx-auto max-w-7xl px-6 py-24">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left column */}
        <div className="flex flex-col gap-2 lg:sticky lg:top-24 lg:col-span-5 lg:self-start">
          <div>
            <p className="label text-brand">Frequently Asked Questions</p>
            <h2 className="mt-4 font-display text-3xl uppercase leading-tight tracking-tight sm:text-4xl">
              Things You
              <br />
              Might Ask
            </h2>
          </div>
          <div className="-mt-2">
            <StackOrbit />
          </div>
        </div>

        {/* Right column — chat-bubble accordion */}
        <div className="space-y-3 lg:col-span-7">
          {FAQS.map((item, i) => {
            const isOpen = openIndex === i
            return (
              <div key={item.q} className="space-y-3">
                {/* Question bubble (left-aligned) */}
                <motion.button
                  initial={false}
                  animate={{ width: isOpen ? 'auto' : '100%' }}
                  transition={{ duration: 0.5, ease: 'easeInOut' }}
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  className={`block min-w-fit max-w-full sm:whitespace-nowrap text-left font-medium transition-colors duration-300 ${
                    isOpen
                      ? 'rounded-t-2xl rounded-br-2xl rounded-bl-sm border border-brand/60 bg-brand/10 pl-6 pr-10 py-4 text-base sm:text-lg text-ink'
                      : 'rounded-2xl border border-line bg-surface px-6 py-4 text-base sm:text-lg text-silver hover:border-brand/40 hover:text-ink'
                  }`}
                >
                  {item.q}
                </motion.button>

                {/* Answer bubble (right-aligned with Codletics logo badge) */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25, ease: 'easeOut' }}
                      className="overflow-hidden"
                    >
                      <div className="flex items-end justify-end gap-3 pt-1">
                        <div className="max-w-xl rounded-t-2xl rounded-bl-2xl rounded-br-sm border border-line bg-bg2 px-6 py-5 text-base leading-relaxed text-silver sm:text-lg">
                          {item.a}
                        </div>
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-brand/40 bg-brand/15 p-2">
                          <img
                            src="/brand/logo-icon.png"
                            alt="Codletics"
                            className="h-full w-full object-contain"
                          />
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
