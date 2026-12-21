import Image from 'next/image'
import { ArrowUpRight, BadgeCheck, Bolt, Focus } from 'lucide-react'
import { Reveal } from '@/components/motion/Reveal'
import type { Profile } from '@/lib/content'

const values = [
  {
    icon: BadgeCheck,
    title: 'Integritas',
    body: 'Komitmen penuh terhadap kualitas dan tanggung jawab kode.',
  },
  {
    icon: Focus,
    title: 'Ketelitian',
    body: 'Detail-oriented dengan daya ingat kuat pada alur sistem.',
  },
  {
    icon: Bolt,
    title: 'Adaptasi',
    body: 'Cepat menguasai teknologi web dan ekosistem AI terbaru.',
  },
]

export function About({ profile }: { profile: Profile }) {
  const socials = [
    { label: 'GitHub', href: profile.socials.github },
    { label: 'LinkedIn', href: profile.socials.linkedin },
  ].filter((s): s is { label: string; href: string } => Boolean(s.href))

  return (
    <section id="about" className="scroll-mt-16 border-b border-border bg-background px-6 py-20 sm:px-10 lg:px-16">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-5" variant="left">
          <div className="rounded-2xl border border-border bg-surface p-3">
            <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-[#0F0F0F]">
              <Image
                src={profile.photoUrl}
                alt={`${profile.fullName} bekerja dengan laptop`}
                fill
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-cover object-top"
              />
            </div>
          </div>
        </Reveal>

        <div className="flex flex-col gap-6 lg:col-span-7">
          <Reveal delay={0.05} variant="right">
            <div className="flex flex-wrap items-center gap-3">
              <span
                className="font-mono-code text-xs uppercase tracking-widest"
                style={{ color: 'var(--nx-accent)' }}
              >
                Tentang Saya
              </span>
              <span className="rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-white/85">
                English Proficiency
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.1} variant="right">
            <div>
              <h2 className="font-display text-3xl font-extrabold text-white sm:text-4xl">
                {profile.fullName}
              </h2>
              <p className="mt-1 text-base font-medium" style={{ color: 'var(--nx-accent)' }}>
                {profile.role}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.15} variant="right">
            <p className="text-pretty text-base leading-relaxed text-white/75">{profile.bio}</p>
          </Reveal>

          <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-3">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <Reveal key={value.title} delay={0.2 + index * 0.08}>
                  <div className="flex h-full flex-col gap-1 rounded-xl border border-border bg-surface p-4">
                    <Icon className="h-5 w-5" style={{ color: 'var(--nx-accent)' }} aria-hidden="true" />
                    <h3 className="text-sm font-bold text-white">{value.title}</h3>
                    <p className="text-xs text-white/60">{value.body}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>

          {socials.length > 0 && (
            <Reveal delay={0.45}>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                {socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-white/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--nx-accent)]"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  )
}
