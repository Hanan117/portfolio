'use client'

import { useState } from 'react'
import { ArrowUpRight, Mail, MessageCircle, Send } from 'lucide-react'
import { buildMailto, contactSchema } from '@/lib/contact'
import { Reveal } from '@/components/motion/Reveal'
import type { Profile } from '@/lib/content'

const FIELDS = ['name', 'email', 'subject', 'message'] as const
type Field = (typeof FIELDS)[number]

const HANAN = ['H', 'A', 'N', 'A', 'N']

export function Contact({ profile }: { profile: Profile }) {
  const [values, setValues] = useState<Record<Field, string> & { honeypot: string }>({
    name: '',
    email: '',
    subject: '',
    message: '',
    honeypot: '',
  })
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({})
  const [sent, setSent] = useState(false)
  const [hananReplay, setHananReplay] = useState(0)

  const setField = (field: Field) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((prev) => ({ ...prev, [field]: e.target.value }))
    setSent(false)
  }

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const parsed = contactSchema.safeParse(values)

    if (!parsed.success) {
      const next: Partial<Record<Field, string>> = {}
      for (const issue of parsed.error.issues) {
        const key = issue.path[0]
        if (typeof key === 'string' && FIELDS.includes(key as Field) && !next[key as Field]) {
          next[key as Field] = issue.message
        }
      }
      setErrors(next)
      return
    }

    setErrors({})
    setSent(true)
    window.location.href = buildMailto(parsed.data, profile.email)
  }

  return (
    <section id="contact" className="scroll-mt-16 border-b border-border bg-background px-6 py-20 sm:px-10 lg:px-16">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-7" variant="left">
          <div className="flex flex-col gap-6 rounded-2xl border border-border bg-surface p-6 sm:p-8">
            <div className="flex flex-col gap-1">
              <span
                className="font-mono-code text-xs uppercase tracking-widest"
                style={{ color: 'var(--nx-accent)' }}
              >
                Kirim Pesan
              </span>
              <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
                Mari Berkolaborasi
              </h2>
            </div>

            <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field label="Nama" field="name" error={errors.name}>
                  {(props) => (
                    <input
                      {...props}
                      id="c-name"
                      type="text"
                      autoComplete="name"
                      placeholder="Nama Anda"
                      value={values.name}
                      onChange={setField('name')}
                    />
                  )}
                </Field>
                <Field label="Email" field="email" error={errors.email}>
                  {(props) => (
                    <input
                      {...props}
                      id="c-email"
                      type="email"
                      autoComplete="email"
                      placeholder="email@domain.com"
                      value={values.email}
                      onChange={setField('email')}
                    />
                  )}
                </Field>
              </div>

              <Field label="Subjek (opsional)" field="subject" error={errors.subject}>
                {(props) => (
                  <input
                    {...props}
                    id="c-subject"
                    type="text"
                    placeholder="Kesempatan Magang / Proyek Kolaborasi"
                    value={values.subject}
                    onChange={setField('subject')}
                  />
                )}
              </Field>

              <Field label="Pesan" field="message" error={errors.message}>
                {(props) => (
                  <textarea
                    {...props}
                    id="c-message"
                    rows={4}
                    placeholder="Ceritakan kebutuhan atau proyek Anda..."
                    value={values.message}
                    onChange={setField('message')}
                  />
                )}
              </Field>

              <input
                type="text"
                name="honeypot"
                value={values.honeypot}
                onChange={(e) => setValues((prev) => ({ ...prev, honeypot: e.target.value }))}
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-sm font-semibold transition-transform hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  style={{ backgroundColor: 'var(--nx-accent)', color: 'var(--nx-accent-ink)' }}
                >
                  <span>Kirim Pesan</span>
                  <Send className="h-4 w-4" aria-hidden="true" />
                </button>

                {sent && (
                  <p className="max-w-xs text-xs text-white/70" role="status">
                    Email client dibuka. Jika tidak terbuka, kirim langsung ke{' '}
                    <a
                      href={`mailto:${profile.email}`}
                      className="font-semibold underline decoration-[color:var(--nx-accent)] underline-offset-4"
                    >
                      {profile.email}
                    </a>
                    .
                  </p>
                )}
              </div>
            </form>
          </div>
        </Reveal>

        <div className="flex h-full flex-col lg:col-span-5">
          <Reveal delay={0.05} variant="right">
            <div className="flex flex-col gap-4">
              <span
                className="font-mono-code text-xs uppercase tracking-widest"
                style={{ color: 'var(--nx-accent)' }}
              >
                Kontak Langsung
              </span>
              <p className="text-pretty text-base leading-relaxed text-white/80">
                Terima kasih telah melihat portofolio saya. Saya selalu antusias untuk belajar hal baru
                dan terbuka untuk kesempatan magang maupun proyek kolaborasi. Silakan hubungi saya kapan
                saja melalui:
              </p>
            </div>
          </Reveal>

          <button
            type="button"
            onClick={() => setHananReplay((n) => n + 1)}
            aria-label="Ulangi animasi HANAN"
            title="Klik untuk ulangi animasi"
            className="group @container my-6 hidden min-h-0 w-full flex-1 cursor-pointer items-center justify-center overflow-hidden rounded-xl py-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--nx-accent)] md:my-8 lg:flex"
          >
            <span
              key={hananReplay}
              aria-hidden="true"
              className="pointer-events-none flex select-none items-center justify-center whitespace-nowrap font-display text-[clamp(44px,24cqw,104px)] font-black uppercase leading-none tracking-[-0.03em] text-white/15 transition-colors duration-300 group-hover:text-white/25"
            >
              {HANAN.map((ch, i) => (
                <span key={i} className="hanan-letter" style={{ animationDelay: `${i * 120}ms` }}>
                  {ch}
                </span>
              ))}
            </span>
          </button>

          <Reveal delay={0.1} variant="right">
            <div className="flex flex-col gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center justify-between gap-3 rounded-xl border border-border bg-surface p-4 transition-colors hover:border-white/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--nx-accent)]"
              >
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5" style={{ color: 'var(--nx-accent)' }} aria-hidden="true" />
                  <div className="flex flex-col">
                    <span className="text-xs text-white/55">Email</span>
                    <span className="break-all text-sm font-semibold text-white">{profile.email}</span>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-white/60" aria-hidden="true" />
              </a>

              <a
                href={`https://wa.me/${profile.phoneWa.replace(/\D/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-xl border border-border bg-surface p-4 transition-colors hover:border-white/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--nx-accent)]"
              >
                <div className="flex items-center gap-3">
                  <MessageCircle
                    className="h-5 w-5"
                    style={{ color: 'var(--nx-accent)' }}
                    aria-hidden="true"
                  />
                  <div className="flex flex-col">
                    <span className="text-xs text-white/55">WhatsApp</span>
                    <span className="text-sm font-semibold tabular-nums text-white">{profile.phoneWa}</span>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-white/60" aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Field({
  label,
  field,
  error,
  children,
}: {
  label: string
  field: Field
  error?: string
  children: (props: {
    'aria-invalid': boolean
    'aria-describedby'?: string
    className: string
  }) => React.ReactNode
}) {
  const errorId = `c-${field}-error`
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={`c-${field}`} className="text-xs font-medium text-white/80">
        {label}
      </label>
      {children({
        'aria-invalid': Boolean(error),
        'aria-describedby': error ? errorId : undefined,
        className:
          'rounded-xl border border-border bg-background px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-[color:var(--nx-accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--nx-accent)]',
      })}
      {error && (
        <span id={errorId} className="text-xs text-[#FF9B8A]" role="alert">
          {error}
        </span>
      )}
    </div>
  )
}
