import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowUpRight, Code2 } from 'lucide-react'
import { Nav } from '@/components/sections/Nav'
import { Footer } from '@/components/sections/Footer'
import { getProfile, getProjectBySlug, PROJECT_SLUGS } from '@/lib/queries'

type PageProps = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return PROJECT_SLUGS.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const project = await getProjectBySlug(slug)
  if (!project) return { title: 'Proyek tidak ditemukan' }
  return {
    title: project.title,
    description: project.summary,
  }
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params
  const [project, profile] = await Promise.all([getProjectBySlug(slug), getProfile()])
  if (!project) notFound()

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Nav />
      <main id="main" className="flex-1">
        <article className="mx-auto flex max-w-4xl flex-col gap-8 px-6 py-16 sm:px-10">
          <Link
            href="/#projects"
            className="inline-flex w-fit items-center gap-2 text-sm font-medium text-white/70 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--nx-accent)]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Kembali ke proyek
          </Link>

          <header className="flex flex-col gap-4">
            <span
              className="font-mono-code text-xs uppercase tracking-widest"
              style={{ color: 'var(--nx-accent)' }}
            >
              {project.year} · {project.role}
            </span>
            <h1 className="font-display text-4xl font-extrabold text-white sm:text-5xl">{project.title}</h1>
            <p className="max-w-2xl text-pretty text-base leading-relaxed text-white/75">{project.summary}</p>
            <div className="flex flex-wrap gap-1.5">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono-code text-[11px] text-white/75"
                >
                  {tech}
                </span>
              ))}
            </div>
          </header>

          <div className="relative aspect-video overflow-hidden rounded-2xl border border-border bg-surface">
            <Image
              src={project.thumbnailUrl}
              alt={`Antarmuka aplikasi ${project.title}`}
              fill
              priority
              sizes="(min-width: 1024px) 896px, 90vw"
              className="object-cover"
            />
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            <section className="flex flex-col gap-2">
              <h2 className="text-sm font-semibold uppercase tracking-widest text-white/60">Proses</h2>
              <p className="text-base leading-relaxed text-white/80">{project.process}</p>
            </section>
            <section className="flex flex-col gap-2">
              <h2 className="text-sm font-semibold uppercase tracking-widest text-white/60">Hasil</h2>
              <p className="text-base leading-relaxed text-white/80">{project.outcome}</p>
            </section>
          </div>

          {(project.demoUrl || project.repoUrl) && (
            <div className="flex flex-wrap gap-3">
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2 text-sm font-semibold text-white transition-colors hover:border-white/30"
                >
                  Live demo
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2 text-sm font-semibold text-white transition-colors hover:border-white/30"
                >
                  <Code2 className="h-4 w-4" aria-hidden="true" />
                  Repository
                </a>
              )}
            </div>
          )}
        </article>
      </main>
      {profile && <Footer profile={profile} />}
    </div>
  )
}
