import { createFileRoute, Link } from '@tanstack/react-router'
import { useState, useEffect } from 'react'
import { Mail, BookOpen, Send, CheckCircle, AlertCircle, X, Copy, Check, Clock, ShieldCheck } from 'lucide-react'
import GlassCard from '../components/ui/GlassCard'
import FAQSection from '../components/ui/FAQSection'
import { serializeJsonLd } from '../utils/solverSchema'

const WEB3FORMS_ACCESS_KEY = '4f2b858b-1d17-4c9e-8b9f-1509ce570b6e'
const SUPPORT_EMAIL = 'support@thecalcpro.com'

export const Route = createFileRoute('/contact')({
  head: () => ({
    meta: [
      { title: 'Contact TheCalcPro — Support & Calculator Requests' },
      { name: 'description', content: 'Have a question, calculator request, or feedback for TheCalcPro? Contact our support and engineering team.' },
      { property: 'og:title', content: 'Contact TheCalcPro — Support & Inquiries' },
      { property: 'og:description', content: 'Have a question, calculator request, or feedback for TheCalcPro? Contact our support and engineering team.' },
      { name: 'twitter:title', content: 'Contact TheCalcPro — Support & Inquiries' },
      { name: 'twitter:description', content: 'Have a question, calculator request, or feedback for TheCalcPro? Contact our support and engineering team.' },
      { property: 'og:url', content: 'https://thecalcpro.com/contact' },
      { name: 'robots', content: 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1' },
    ],
  }),
  component: ContactPage,
})

interface ToastState {
  show: boolean
  type: 'success' | 'error'
  message: string
}

const CONTACT_FAQS = [
  {
    q: 'How can I request a new math, finance, or engineering calculator?',
    a: 'Use the contact form above or email support@thecalcpro.com with the calculator name, the standard textbook or industry formula you want supported, and any unit conversions needed. Most community-requested tools are reviewed and added within two weeks.',
  },
  {
    q: 'How should I report a calculation discrepancy or rounding question?',
    a: 'Include the exact URL (or click the "Share Result" button on any solver page to copy a pre-filled ?query= link), your input values, whether your angle mode was set to Degrees or Radians, and the expected textbook output so our engineering team can reproduce it immediately.',
  },
  {
    q: 'Can teachers and educational websites embed or link to TheCalcPro solvers?',
    a: 'Yes! Every solver on TheCalcPro is 100% free for classroom instruction, syllabi, homework portals, and educational blogs. You can deep-link directly to solved examples or copy the responsive iframe embed snippet available on each solver page.',
  },
  {
    q: 'Do you store any equations or datasets I enter before contacting support?',
    a: 'No. Because TheCalcPro runs 100% client-side in your browser, we never see your calculations unless you explicitly paste them into your support message.',
  },
]

function ContactPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [topic, setTopic] = useState('New Calculator Request')
  const [message, setMessage] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [submittedOk, setSubmittedOk] = useState(false)
  const [emailCopied, setEmailCopied] = useState(false)
  const [toast, setToast] = useState<ToastState>({
    show: false,
    type: 'success',
    message: '',
  })

  useEffect(() => {
    if (toast.show) {
      const timer = setTimeout(() => {
        setToast(prev => ({ ...prev, show: false }))
      }, 6000)
      return () => clearTimeout(timer)
    }
  }, [toast.show])

  const showNotification = (type: 'success' | 'error', msg: string) => {
    setToast({ show: true, type, message: msg })
  }

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(SUPPORT_EMAIL)
    setEmailCopied(true)
    setTimeout(() => setEmailCopied(false), 2000)
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!name.trim() || !email.trim() || !message.trim()) {
      showNotification('error', 'Please fill out your name, email, and message before submitting.')
      return
    }

    setSubmitting(true)
    setSubmittedOk(false)

    try {
      const formData = new FormData(e.currentTarget)
      formData.set('access_key', WEB3FORMS_ACCESS_KEY)
      formData.set('subject', `[TheCalcPro] ${topic} — from ${name.trim()}`)
      formData.set('from_name', 'TheCalcPro Contact Form')

      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: formData,
      })

      const data = await res.json().catch(() => null)

      if (!res.ok || !data?.success) {
        throw new Error(data?.message || 'Unable to send message right now. Please email support@thecalcpro.com directly.')
      }

      setSubmittedOk(true)
      showNotification('success', `Thank you, ${name.trim()}! Your message has been sent to our team.`)
      setName('')
      setEmail('')
      setMessage('')
    } catch (err: unknown) {
      const errorMessage =
        err instanceof Error ? err.message : 'Transmission failed. Please check your connection and try again.'
      console.error('Web3Forms submission error:', err)
      showNotification('error', errorMessage)
    } finally {
      setSubmitting(false)
    }
  }

  const contactSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ContactPage',
        '@id': 'https://thecalcpro.com/contact#webpage',
        url: 'https://thecalcpro.com/contact',
        name: 'Contact TheCalcPro — Support & Calculator Requests',
        description: 'Have a question, calculator request, or feedback for TheCalcPro? Contact our support and engineering team.',
        dateModified: '2026-12-09',
        isPartOf: { '@id': 'https://thecalcpro.com/#website' },
        publisher: { '@id': 'https://thecalcpro.com/#organization' },
        breadcrumb: { '@id': 'https://thecalcpro.com/contact#breadcrumb' },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://thecalcpro.com/contact#breadcrumb',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://thecalcpro.com' },
          { '@type': 'ListItem', position: 2, name: 'Contact', item: 'https://thecalcpro.com/contact' },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: CONTACT_FAQS.map(f => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 relative">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(contactSchema) }} />

      {toast.show && (
        <div
          className="fixed top-6 right-6 z-50 flex items-center gap-3.5 px-5 py-4 rounded-2xl backdrop-blur-xl border shadow-2xl animate-fade-in transition-all duration-300 max-w-md"
          style={{
            background: toast.type === 'success' ? 'rgba(16, 185, 129, 0.14)' : 'rgba(239, 68, 68, 0.14)',
            borderColor: toast.type === 'success' ? 'rgba(16, 185, 129, 0.3)' : 'rgba(239, 68, 68, 0.3)',
            boxShadow: '0 20px 40px rgba(0,0,0,0.45)',
          }}
        >
          {toast.type === 'success' ? (
            <CheckCircle size={20} className="text-emerald-400 shrink-0" />
          ) : (
            <AlertCircle size={20} className="text-red-400 shrink-0" />
          )}

          <div className="flex-1 text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
            {toast.message}
          </div>

          <button
            type="button"
            onClick={() => setToast(prev => ({ ...prev, show: false }))}
            className="transition-colors cursor-pointer shrink-0 ml-2"
            style={{ color: 'var(--text-secondary)' }}
            aria-label="Close notification"
          >
            <X size={15} />
          </button>
        </div>
      )}

      <div className="absolute top-20 left-1/4 w-[350px] h-[350px] bg-amber-glow rounded-full filter blur-[110px] pointer-events-none -z-10 opacity-50" />

      {/* Page Header */}
      <div className="text-center mb-12 space-y-4">
        <span className="inline-block px-4 py-1.5 rounded-full bg-amber/10 text-amber text-[10px] font-black uppercase tracking-[0.2em] border border-amber/20">
          Inquiries &amp; Support
        </span>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-none" style={{ color: 'var(--text-primary)' }}>
          Get In <span className="text-amber">Touch</span>
        </h1>
        <p className="text-sm sm:text-base max-w-2xl mx-auto leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          Have a calculation question, new solver suggestion, formula bug report, or classroom inquiry? Send a message directly to our math &amp; engineering team.
        </p>
      </div>

      {/* Main Contact Grid — Spacious 380px Left Info Panel + Fluid Right Form */}
      <div className="grid grid-cols-1 xl:grid-cols-[380px_1fr] gap-8 items-stretch mb-16">
        {/* Direct Channels Card */}
        <GlassCard className="flex flex-col justify-between gap-6 p-6 sm:p-8" hover={false}>
          <div className="space-y-6">
            <div className="space-y-2">
              <h2 className="text-lg font-black uppercase tracking-wide" style={{ color: 'var(--text-primary)' }}>
                Direct Channels
              </h2>
              <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                Reach out for formula verification, custom calculator requests, or educational embedding questions.
              </p>
            </div>

            <div className="space-y-3.5">
              {/* Email Support Box — Full visibility, never truncated, with 1-click Copy */}
              <div
                className="p-4 rounded-2xl transition-all duration-200 hover:border-amber/30 space-y-3"
                style={{ background: 'var(--bg-surface-2)', border: '1px solid var(--border)' }}
              >
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 bg-amber-glow text-amber border border-amber/15">
                    <Mail size={18} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[10px] font-black uppercase tracking-wider mb-1" style={{ color: 'var(--text-muted)' }}>
                      Email Support
                    </div>
                    <a
                      href={`mailto:${SUPPORT_EMAIL}`}
                      className="text-sm font-bold font-mono break-all hover:text-amber transition-colors block"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {SUPPORT_EMAIL}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <a
                    href={`mailto:${SUPPORT_EMAIL}`}
                    className="flex-1 text-center py-2 px-3 rounded-xl text-xs font-bold transition-colors border hover:border-amber/40"
                    style={{ background: 'var(--bg-surface)', color: 'var(--text-primary)', borderColor: 'var(--border)' }}
                  >
                    Open Mail App
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-bold transition-colors border cursor-pointer hover:border-amber/40"
                    style={{
                      background: emailCopied ? 'rgba(16, 185, 129, 0.12)' : 'var(--bg-surface)',
                      color: emailCopied ? '#34d399' : 'var(--text-secondary)',
                      borderColor: emailCopied ? 'rgba(16, 185, 129, 0.3)' : 'var(--border)',
                    }}
                  >
                    {emailCopied ? <Check size={13} /> : <Copy size={13} />}
                    {emailCopied ? 'Copied' : 'Copy'}
                  </button>
                </div>
              </div>

              {/* Response Time */}
              <div
                className="flex items-center gap-3.5 p-4 rounded-2xl"
                style={{ background: 'var(--bg-surface-2)', border: '1px solid var(--border)' }}
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 bg-amber-glow text-amber border border-amber/15">
                  <Clock size={18} />
                </div>
                <div>
                  <div className="text-[10px] font-black uppercase tracking-wider mb-0.5" style={{ color: 'var(--text-muted)' }}>
                    Typical Response Time
                  </div>
                  <div className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                    Within 24–48 Business Hours
                  </div>
                </div>
              </div>

              {/* Formula Tutorials */}
              <div
                className="flex items-center gap-3.5 p-4 rounded-2xl transition-all duration-200 hover:border-amber/30"
                style={{ background: 'var(--bg-surface-2)', border: '1px solid var(--border)' }}
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 bg-amber-glow text-amber border border-amber/15">
                  <BookOpen size={18} />
                </div>
                <div>
                  <div className="text-[10px] font-black uppercase tracking-wider mb-0.5" style={{ color: 'var(--text-muted)' }}>
                    Formula Tutorials &amp; Guides
                  </div>
                  <Link to="/blog" className="text-sm font-semibold hover:text-amber transition-colors" style={{ color: 'var(--text-primary)' }}>
                    Browse Math &amp; Engineering Blog →
                  </Link>
                </div>
              </div>

              {/* Official Chrome Extension */}
              <div
                className="flex items-center gap-3.5 p-4 rounded-2xl transition-all duration-200 hover:border-amber/30"
                style={{ background: 'var(--bg-surface-2)', border: '1px solid var(--border)' }}
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 bg-amber-glow border border-amber/15">
                  <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
                    <circle cx="24" cy="24" r="20" fill="#4285F4" />
                    <path d="M24 4a20 20 0 0 1 17.32 10H24a10 10 0 0 0-8.66 5L8.02 9.4A19.94 19.94 0 0 1 24 4z" fill="#EA4335" />
                    <path d="M8.02 9.4 15.34 22A10 10 0 0 0 24 34l-7.32 9.6A20 20 0 0 1 8.02 9.4z" fill="#34A853" />
                    <path d="M41.32 14A20 20 0 0 1 16.68 43.6L24 34a10 10 0 0 0 8.66-15H24v-5h17.32z" fill="#FBBC05" />
                    <circle cx="24" cy="24" r="8" fill="#ffffff" />
                    <circle cx="24" cy="24" r="6" fill="#4285F4" />
                  </svg>
                </div>
                <div>
                  <div className="text-[10px] font-black uppercase tracking-wider mb-0.5" style={{ color: 'var(--text-muted)' }}>
                    Chrome Web Store
                  </div>
                  <a
                    href="https://chromewebstore.google.com/detail/thecalcpro-%E2%80%94-scientific-c/lalcepeafpnlelofnailmgihkpjpgljb"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold hover:text-amber transition-colors"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    Install Free Chrome Extension ↗
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div
            className="flex items-center gap-2 text-[10px] font-mono tracking-wider uppercase border-t pt-4"
            style={{ color: 'var(--text-muted)', borderColor: 'var(--border)' }}
          >
            <ShieldCheck size={14} className="text-emerald-400 shrink-0" />
            <span>100% Client-Side Privacy · Zero Data Tracking</span>
          </div>
        </GlassCard>

        {/* Web3Forms Contact Form Card */}
        <GlassCard className="p-6 sm:p-10" hover={false}>
          <div className="mb-6 space-y-1">
            <h2 className="text-xl font-black tracking-tight" style={{ color: 'var(--text-primary)' }}>
              Send Us a Message
            </h2>
            <p className="text-xs sm:text-sm" style={{ color: 'var(--text-muted)' }}>
              Fill out the form below and we&apos;ll reply straight to your email inbox.
            </p>
          </div>

          {submittedOk && (
            <div
              className="mb-6 p-4 rounded-2xl border flex items-start gap-3 animate-fade-in"
              style={{ background: 'rgba(16, 185, 129, 0.1)', borderColor: 'rgba(16, 185, 129, 0.28)' }}
            >
              <CheckCircle size={18} className="text-emerald-400 shrink-0 mt-0.5" />
              <div className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                <strong>Message received!</strong> Thank you for contacting TheCalcPro — our team will get back to you within 24–48 business hours.
              </div>
            </div>
          )}

          <form
            action="https://api.web3forms.com/submit"
            method="POST"
            onSubmit={handleSubmit}
            className="space-y-5"
          >
            <input type="hidden" name="access_key" value={WEB3FORMS_ACCESS_KEY} />
            <input type="checkbox" name="botcheck" className="hidden" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label htmlFor="contact-name" className="block text-[10px] font-black uppercase tracking-widest ml-1" style={{ color: 'var(--text-muted)' }}>
                  Your Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  required
                  disabled={submitting}
                  className="w-full px-4 py-3.5 rounded-2xl outline-none transition-all border focus:border-amber/40 focus:ring-2 focus:ring-amber-glow disabled:opacity-50 font-medium text-sm"
                  style={{ background: 'var(--bg-surface-2)', color: 'var(--text-primary)', borderColor: 'var(--border)' }}
                  placeholder="e.g. Ada Lovelace"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="contact-email" className="block text-[10px] font-black uppercase tracking-widest ml-1" style={{ color: 'var(--text-muted)' }}>
                  Email Address *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                  disabled={submitting}
                  className="w-full px-4 py-3.5 rounded-2xl outline-none transition-all border focus:border-amber/40 focus:ring-2 focus:ring-amber-glow disabled:opacity-50 font-medium text-sm"
                  style={{ background: 'var(--bg-surface-2)', color: 'var(--text-primary)', borderColor: 'var(--border)' }}
                  placeholder="e.g. ada@example.com"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="contact-topic" className="block text-[10px] font-black uppercase tracking-widest ml-1" style={{ color: 'var(--text-muted)' }}>
                Inquiry Topic
              </label>
              <select
                id="contact-topic"
                name="topic"
                value={topic}
                onChange={e => setTopic(e.target.value)}
                disabled={submitting}
                className="w-full px-4 py-3.5 rounded-2xl outline-none transition-all border focus:border-amber/40 focus:ring-2 focus:ring-amber-glow disabled:opacity-50 font-medium text-sm"
                style={{ background: 'var(--bg-surface-2)', color: 'var(--text-primary)', borderColor: 'var(--border)' }}
              >
                <option value="New Calculator Request">New Calculator Request</option>
                <option value="Formula or Calculation Question">Formula or Calculation Question</option>
                <option value="Bug Report">Bug Report</option>
                <option value="Classroom / Academic Embedding">Classroom / Academic Embedding</option>
                <option value="General Feedback">General Feedback</option>
              </select>
            </div>

            <div className="space-y-2">
              <label htmlFor="contact-message" className="block text-[10px] font-black uppercase tracking-widest ml-1" style={{ color: 'var(--text-muted)' }}>
                Message Details *
              </label>
              <textarea
                id="contact-message"
                name="message"
                value={message}
                onChange={e => setMessage(e.target.value)}
                required
                rows={5}
                disabled={submitting}
                className="w-full px-4 py-3.5 rounded-2xl outline-none resize-y transition-all border focus:border-amber/40 focus:ring-2 focus:ring-amber-glow disabled:opacity-50 font-medium text-sm leading-relaxed"
                style={{ background: 'var(--bg-surface-2)', color: 'var(--text-primary)', borderColor: 'var(--border)' }}
                placeholder="Share your calculator suggestion, formula question, or feedback..."
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="amber-btn w-full flex items-center justify-center gap-2.5 py-4 transition-all duration-300 disabled:opacity-50 cursor-pointer text-sm font-bold uppercase tracking-widest shadow-lg hover:shadow-amber/15 group"
            >
              {submitting ? (
                <>
                  <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-[#1a0f00]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Sending Message...
                </>
              ) : (
                <>
                  <Send size={15} className="group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform" />
                  Send Message
                </>
              )}
            </button>
          </form>
        </GlassCard>
      </div>

      <FAQSection items={CONTACT_FAQS} title="Support & Calculator Request FAQ" />

      <section className="mt-12 p-8 rounded-3xl space-y-4" style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)' }}>
        <h2 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>
          Guidelines for Feature Suggestions, Classroom Support &amp; Formula Reviews
        </h2>
        <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          TheCalcPro maintains over 60 interactive math, statistics, finance, gaming, and engineering calculators built for fast, distraction-free learning. When submitting a new tool request, sharing the exact textbook convention, ISO/NEC engineering standard, or unit system you work with helps our team design clean input controls and accurate step-by-step LaTeX explanations from day one.
        </p>
        <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          Educators, curriculum authors, and university departments are also welcome to reach out regarding deep-linked problem sets, accessibility improvements, or bulk formula verification across Algebra, Calculus, Linear Algebra, and Descriptive Statistics.
        </p>
      </section>
    </div>
  )
}
