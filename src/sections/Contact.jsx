import { useState } from 'react'
import { LoadingOutlined } from '@ant-design/icons'
import { isEmailJsConfigured, sendProjectInquiry } from '../config/emailjs'

const TYPES = ['New product', 'Existing system', 'AI & automation', 'Integration', 'Other']

export default function Contact() {
  const [st, setSt] = useState({ s: 'idle' })
  const [errs, setErrs] = useState({})

  async function submit(e) {
    e.preventDefault()
    if (st.s === 'loading') return

    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))
    const v = {}
    if (!data.from_name?.trim()) v.from_name = 'Enter your full name.'
    if (!/^\S+@\S+\.\S+$/.test(data.from_email ?? '')) v.from_email = 'Enter a valid work email.'
    if (!data.project_type) v.project_type = 'Select a project type.'
    if ((data.message ?? '').trim().length < 20) v.message = 'Describe the project in at least 20 characters.'
    setErrs(v)
    if (Object.keys(v).length) return

    if (!isEmailJsConfigured()) {
      return setSt({
        s: 'err',
        m: 'Email service is not configured. Set VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY.',
      })
    }

    setSt({ s: 'loading' })
    try {
      await sendProjectInquiry(form)
      setSt({ s: 'ok' })
      form.reset()
    } catch {
      setSt({ s: 'err', m: 'Something went wrong. Please try again.' })
    }
  }

  const field = 'mt-2 w-full rounded-md border border-line bg-surface px-4 py-3 text-sm outline-none transition-colors focus:outline-none'
  const Field = ({ n, l, children }) => (
    <div>
      <label htmlFor={n} className="text-sm text-silver">{l}</label>
      {children}
      {errs[n] && <p role="alert" className="mt-1 text-xs text-red-400">{errs[n]}</p>}
    </div>
  )

  return (
    <section id="contact" className="relative overflow-hidden py-28">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 h-[30rem] w-[44rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-forest/30 blur-[140px]" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2">
        <div>
          <p className="label text-brand">Let's build something meaningful.</p>
          <h2 className="mt-4 font-display text-2xl leading-snug sm:text-3xl">Have an Idea Worth Engineering?</h2>
          <p className="mt-6 max-w-md text-silver">
            Whether you're developing a new product, improving an existing system, or exploring intelligent solutions, let's discuss how we can bring your vision to life.
          </p>
        </div>
        <form onSubmit={submit} noValidate className="space-y-5 rounded-xl border border-line bg-bg/70 p-8">
          <Field n="from_name" l="Full name"><input id="from_name" name="from_name" autoComplete="name" className={field} /></Field>
          <Field n="from_email" l="Work email"><input id="from_email" name="from_email" type="email" autoComplete="email" className={field} /></Field>
          <Field n="company_name" l="Company name (optional)"><input id="company_name" name="company_name" autoComplete="organization" className={field} /></Field>
          <Field n="project_type" l="Project type">
            <select id="project_type" name="project_type" defaultValue="" className={field}>
              <option value="" disabled>Select one</option>
              {TYPES.map((t) => <option key={t}>{t}</option>)}
            </select>
          </Field>
          <Field n="message" l="Project details"><textarea id="message" name="message" rows={5} className={`${field} resize-none`} /></Field>
          <button
            type="submit"
            disabled={st.s === 'loading'}
            className="flex items-center gap-2 rounded-md bg-brand px-5 py-3 text-sm font-medium text-bg transition-colors hover:bg-deep hover:text-ink disabled:opacity-60"
          >
            {st.s === 'loading' && <LoadingOutlined style={{ fontSize: 16 }} spin />}
            {st.s === 'loading' ? 'Sending...' : 'Start a Project'}
          </button>
          <p role="status" className={`text-sm ${st.s === 'err' ? 'text-red-400' : 'text-brand'}`}>
            {st.s === 'ok' ? 'Message sent successfully! We will reply by email.' : st.m}
          </p>
        </form>
      </div>
    </section>
  )
}
