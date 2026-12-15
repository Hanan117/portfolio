import { Nav } from '@/components/sections/Nav'
import { Footer } from '@/components/sections/Footer'
import { HeroNexa } from '@/components/sections/HeroNexa'
import { About } from '@/components/sections/About'
import { Skills } from '@/components/sections/Skills'
import { Projects } from '@/components/sections/Projects'
import { getProfile, getProjects, getSkills, getStats } from '@/lib/queries'

export default async function Page() {
  const [profile, stats, skills, projects] = await Promise.all([
    getProfile(),
    getStats(),
    getSkills(),
    getProjects(),
  ])

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Nav />
      <main id="main" className="flex-1">
        {profile && <HeroNexa profile={profile} stats={stats} />}
        {profile && <About profile={profile} />}
        <Skills skills={skills} />
        <Projects projects={projects} />
      </main>
      {profile && <Footer profile={profile} />}
    </div>
  )
}
