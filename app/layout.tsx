import type { Metadata } from 'next'
import localFont from 'next/font/local'
import './globals.css'
import { ThemeProvider } from '@/components/providers/ThemeProvider'
import { LenisProvider } from '@/components/providers/LenisProvider'
import { profile } from '@/lib/content'

const archivo = localFont({
  src: './fonts/archivo-latin.woff2',
  weight: '100 900',
  variable: '--font-archivo',
  display: 'swap',
})

const figtree = localFont({
  src: './fonts/figtree-latin.woff2',
  weight: '300 900',
  variable: '--font-figtree',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
  title: {
    default: 'A Hanan Ashrawi Manap — Web Developer & AI Enthusiast',
    template: '%s — A Hanan Ashrawi Manap',
  },
  description: profile.bio,
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    siteName: 'A Hanan Ashrawi Manap',
    title: 'A Hanan Ashrawi Manap — Web Developer & AI Enthusiast',
    description: profile.bio,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'A Hanan Ashrawi Manap — Web Developer & AI Enthusiast',
    description: profile.bio,
  },
  robots: { index: true, follow: true },
}

const accentBootstrap = `try{var a=localStorage.getItem('portfolio-accent');if(a){var m={"#C6F432":["rgba(198,244,50,0.25)","rgba(198,244,50,0.16)"],"#A78BFA":["rgba(167,139,250,0.25)","rgba(167,139,250,0.16)"],"#5CCBFF":["rgba(92,203,255,0.25)","rgba(92,203,255,0.16)"],"#FF7A59":["rgba(255,122,89,0.25)","rgba(255,122,89,0.16)"],"#FF6FB5":["rgba(255,111,181,0.25)","rgba(255,111,181,0.16)"]}[a.toUpperCase()];if(m){var s=document.documentElement.style;s.setProperty('--nx-accent',a);s.setProperty('--nx-accent-glow',m[0]);s.setProperty('--nx-grid-glow',m[1])}}}catch(e){}`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${archivo.variable} ${figtree.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: accentBootstrap }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only rounded-md bg-surface px-4 py-2 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:outline-2 focus:outline-offset-2 focus:outline-[color:var(--nx-accent)]"
        >
          Lompat ke konten
        </a>
        <ThemeProvider>
          <LenisProvider>{children}</LenisProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
