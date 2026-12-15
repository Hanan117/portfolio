import type { Profile } from '@/lib/content'

export function Footer({ profile }: { profile: Profile }) {
  return (
    <footer className="bg-background px-6 py-10 sm:px-10 lg:px-16">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <span className="text-xs text-white/60">© 2025 {profile.fullName}</span>
        <div className="flex items-center gap-6 text-xs text-white/70">
          <a href="#home" className="transition-colors hover:text-white">
            Home
          </a>
          <a href="#projects" className="transition-colors hover:text-white">
            Projects
          </a>
          <a href="#contact" className="transition-colors hover:text-white">
            Contact
          </a>
        </div>
        <span className="font-mono-code text-xs text-white/50">Built with Next.js · Supabase · Vercel</span>
      </div>
    </footer>
  )
}
