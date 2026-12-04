import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpOutlined, MenuOutlined, CloseOutlined } from '@ant-design/icons'

export const LINKS = ['Home', 'About', 'Services', 'Approach', 'FAQ']
export const sectionId = (s) => s.toLowerCase()

function Logo() {
  return (
    <a href="#home" className="flex items-center gap-3" aria-label="CODLETICS home">
      <img src="/brand/logo-icon.png" alt="" width={34} height={32} className="h-8 w-auto" />
      <span className="font-display text-sm tracking-wider">CODLETICS</span>
    </a>
  )
}

export default function Nav() {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const onScroll = () => {
      setSolid(scrollY > 24)
      const trigger = window.innerHeight * 0.35
      let current = 'home'
      for (const l of LINKS) {
        const el = document.getElementById(sectionId(l))
        if (el && el.getBoundingClientRect().top <= trigger) {
          current = sectionId(l)
        }
      }
      setActive(current)
    }
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${solid || open ? 'bg-bg/90 backdrop-blur border-b border-line' : ''}`}>
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6" aria-label="Primary">
        <Logo />
        <ul className="hidden gap-8 md:flex">
          {LINKS.map((l) => (
            <li key={l}>
              <a
                href={`#${sectionId(l)}`}
                className={`relative py-2 text-sm transition-colors hover:text-ink ${active === sectionId(l) ? 'text-ink' : 'text-silver'}`}
              >
                {l}
                {active === sectionId(l) && (
                  <motion.span
                    layoutId="nav-underline"
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-x-0 -bottom-0.5 h-px bg-brand"
                  />
                )}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="group hidden items-center gap-2.5 rounded-full bg-brand py-1.5 pl-4 pr-1.5 text-sm font-medium text-bg transition-transform hover:scale-[1.02] md:inline-flex"
        >
          <span>Let&apos;s Talk</span>
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-bg text-ink transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
            <ArrowUpOutlined rotate={45} style={{ fontSize: 12 }} />
          </span>
        </a>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">
          {open ? <CloseOutlined style={{ fontSize: 18 }} /> : <MenuOutlined style={{ fontSize: 18 }} />}
        </button>
      </nav>
      {open && (
        <ul className="border-t border-line px-6 py-4 md:hidden">
          {[...LINKS, "Let's Talk"].map((l) => (
            <li key={l}>
              <a
                onClick={() => setOpen(false)}
                href={`#${l === "Let's Talk" ? 'contact' : sectionId(l)}`}
                className="block py-3 text-silver"
              >
                {l}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
