import { Nav } from '@/components/sections/Nav'
import { Footer } from '@/components/sections/Footer'
import { HeroNexa } from '@/components/sections/HeroNexa'
import { About } from '@/components/sections/About'
import { Skills } from '@/components/sections/Skills'
import { Projects } from '@/components/sections/Projects'
import { ScrollMarquee } from '@/components/motion/ScrollMarquee'
import { Experience } from '@/components/sections/Experience'
import { Contact } from '@/components/sections/Contact'
import { getExperience, getProfile, getProjects, getSkills, getStats } from '@/lib/queries'

export default async function Page() {
  const [profile, stats, skills, projects, experience] = await Promise.all([
    getProfile(),
    getStats(),
    getSkills(),
    getProjects(),
    getExperience(),
  ])

  return (
    <div className="flex min-h-screen flex-col bg-background">
      {profile && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: profile.fullName,
              jobTitle: profile.role,
              description: profile.bio,
              email: `mailto:${profile.email}`,
              telephone: profile.phoneWa,
              sameAs: [profile.socials.github, profile.socials.linkedin].filter(Boolean),
            }),
          }}
        />
      )}
      <Nav />
      <main id="main" className="flex-1">
        {profile && <HeroNexa profile={profile} stats={stats} />}
        {profile && <About profile={profile} />}
        <Skills skills={skills} />
        <Projects projects={projects} />
        <ScrollMarquee />
        <Experience items={experience} />
        {profile && <Contact profile={profile} />}
      </main>
      {profile && <Footer profile={profile} />}
    </div>
  )
}
