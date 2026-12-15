import { Nav } from '@/components/sections/Nav'
import { Footer } from '@/components/sections/Footer'
import { HeroNexa } from '@/components/sections/HeroNexa'
import { getProfile, getStats } from '@/lib/queries'

export default async function Page() {
  const [profile, stats] = await Promise.all([getProfile(), getStats()])

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Nav />
      <main id="main" className="flex-1">
        {profile && <HeroNexa profile={profile} stats={stats} />}
      </main>
      {profile && <Footer profile={profile} />}
    </div>
  )
}
