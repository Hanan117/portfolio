import { Nav } from '@/components/sections/Nav'
import { Footer } from '@/components/sections/Footer'
import { getProfile } from '@/lib/queries'

export default async function Page() {
  const profile = await getProfile()

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Nav />
      <main id="main" className="flex-1" />
      {profile && <Footer profile={profile} />}
    </div>
  )
}
