import { BrainCircuit, Code2, Wrench, type LucideIcon } from 'lucide-react'
import { Reveal } from '@/components/motion/Reveal'
import type { Skill } from '@/lib/content'

const GROUPS: { category: Skill['category']; label: string; icon: LucideIcon }[] = [
  { category: 'hard', label: 'Hard Skills', icon: Code2 },
  { category: 'tools', label: 'Tools', icon: Wrench },
  { category: 'soft', label: 'Soft Skills', icon: BrainCircuit },
]

export function Skills({ skills }: { skills: Skill[] }) {
  return (
    <section id="skills" className="scroll-mt-16 border-b border-border bg-surface-2 px-6 py-20 sm:px-10 lg:px-16">
      <div className="mx-auto flex max-w-6xl flex-col gap-10">
        <Reveal>
          <div className="flex flex-col gap-2">
            <span
              className="font-mono-code text-xs uppercase tracking-widest"
              style={{ color: 'var(--nx-accent)' }}
            >
              Kemampuan &amp; Alat
            </span>
            <h2 className="font-display text-3xl font-extrabold text-white sm:text-4xl">
              Skills &amp; Tech Stack
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {GROUPS.map((group, index) => {
            const Icon = group.icon
            const items = skills.filter((s) => s.category === group.category)
            return (
              <Reveal
                key={group.category}
                delay={index * 0.08}
                className={group.category === 'soft' ? 'md:col-span-2 lg:col-span-1' : undefined}
              >
                <article className="flex h-full flex-col gap-4 rounded-2xl border border-border bg-surface p-6">
                  <div className="flex items-center gap-2.5">
                    <Icon className="h-5 w-5" style={{ color: 'var(--nx-accent)' }} aria-hidden="true" />
                    <h3 className="text-lg font-bold text-white">{group.label}</h3>
                  </div>

                  {group.category === 'soft' ? (
                    <div className="flex flex-wrap gap-2">
                      {items.map((item) => (
                        <span
                          key={item.name}
                          className="rounded-full border border-border bg-background px-3 py-1.5 text-xs text-white/80"
                        >
                          {item.name}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <ul className="flex flex-col gap-2.5 text-sm text-white/80">
                      {items.map((item) => (
                        <li key={item.name} className="flex items-center gap-2">
                          <span
                            className="h-1.5 w-1.5 rounded-full"
                            style={{ backgroundColor: 'var(--nx-accent)' }}
                            aria-hidden="true"
                          />
                          {item.name}
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
