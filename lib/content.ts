export type Profile = {
  fullName: string
  role: string
  bio: string
  email: string
  phoneWa: string
  photoUrl: string
  heroPhotoUrl: string
  socials: { github?: string; linkedin?: string }
}

export type Stat = {
  label: string
  value: string
  caption: string
  icon: 'folder' | 'calendar' | 'globe'
  sortOrder: number
}

export type Project = {
  slug: string
  title: string
  year: number
  role: string
  summary: string
  process: string
  outcome: string
  techStack: string[]
  thumbnailUrl: string
  gallery: string[]
  demoUrl?: string
  repoUrl?: string
  featured: boolean
  sortOrder: number
}

export type Skill = {
  category: 'hard' | 'soft' | 'tools'
  name: string
  level?: number
  sortOrder: number
}

export type Experience = {
  title: string
  org: string
  period: string
  description?: string
  certificateUrl?: string
  sortOrder: number
}

export const profile: Profile = {
  fullName: 'A Hanan Ashrawi Manap',
  role: 'Web Developer and AI Enthusiast',
  bio: 'Web Developer dan AI Enthusiast yang gemar mengeksplorasi kecerdasan buatan serta pengembangan aplikasi web modern. Berbekal penguasaan bahasa Inggris yang baik, saya membawa nilai integritas, ketelitian, dan kemampuan adaptasi ke dalam setiap proyek yang saya kerjakan.',
  email: 'ashrawyhanan1117@gmail.com',
  phoneWa: '+6287755889669',
  photoUrl: '/images/about-photo.jpg',
  heroPhotoUrl: '/images/hero-portrait.png',
  socials: {},
}

export const stats: Stat[] = [
  { label: 'Projects', value: '5', caption: 'Built solo', icon: 'folder', sortOrder: 1 },
  { label: 'Training', value: '05', caption: 'Months at Pondok IT', icon: 'calendar', sortOrder: 2 },
  { label: 'Year', value: '2026', caption: 'Portfolio edition', icon: 'globe', sortOrder: 3 },
]

const processLine =
  'Merancang UI, membangun struktur halaman dengan HTML/CSS/JS, menghubungkan dengan database sederhana.'

export const projects: Project[] = [
  {
    slug: 'santri-permit',
    title: 'Santri Permit',
    year: 2026,
    role: 'Solo Developer',
    summary:
      'Aplikasi perizinan santri untuk memudahkan pengelolaan izin keluar-masuk pondok.',
    process: processLine,
    outcome: 'Aplikasi berjalan dengan alur perizinan yang jelas dan mudah digunakan.',
    techStack: ['HTML', 'CSS', 'JavaScript'],
    thumbnailUrl: '/images/proj-santri.jpg',
    gallery: [],
    featured: true,
    sortOrder: 1,
    demoUrl: 'https://santri-permitt.vercel.app/',
  },
  {
    slug: 'lifeup',
    title: 'LifeUp',
    year: 2026,
    role: 'Solo Developer',
    summary:
      'Aplikasi habit creation untuk membantu pengguna membangun kebiasaan baik.',
    process: processLine,
    outcome: 'Aplikasi berjalan dengan fitur pelacakan kebiasaan harian.',
    techStack: ['HTML', 'CSS', 'JavaScript'],
    thumbnailUrl: '/images/proj-lifeup.jpg',
    gallery: [],
    featured: true,
    sortOrder: 2,
    demoUrl: 'https://lifeup-delta.vercel.app',
  },
  {
    slug: 'literacy',
    title: 'Literacy',
    year: 2026,
    role: 'Solo Developer',
    summary:
      'Aplikasi baca buku untuk membantu pengguna mengelola reading list.',
    process: processLine,
    outcome: 'Aplikasi berjalan dengan fitur daftar buku dan progres baca.',
    techStack: ['HTML', 'CSS', 'JavaScript'],
    thumbnailUrl: '/images/proj-literacy.jpg',
    gallery: [],
    featured: true,
    sortOrder: 3,
    demoUrl: 'https://literacy-lovat.vercel.app',
  },
  {
    slug: 'voxly',
    title: 'Voxly',
    year: 2026,
    role: 'Solo Developer',
    summary:
      'Aplikasi English learning untuk membantu pengguna belajar bahasa Inggris.',
    process: processLine,
    outcome: 'Aplikasi berjalan dengan fitur latihan kosakata dan kuis.',
    techStack: ['HTML', 'CSS', 'JavaScript'],
    thumbnailUrl: '/images/proj-voxly.jpg',
    gallery: [],
    featured: true,
    sortOrder: 4,
    demoUrl: 'https://voxly-mu.vercel.app/',
  },
  {
    slug: 'portofolio',
    title: 'Portofolio',
    year: 2026,
    role: 'Solo Developer',
    summary:
      'Portofolio pribadi yang menampilkan profil, skill, proyek, dan pengalaman.',
    process: 'Merancang UI, membangun dengan Next.js + Tailwind + Three.js, deploy ke Vercel.',
    outcome: 'Portofolio live dengan konten dinamis dan pengalaman 3D interaktif.',
    techStack: ['Next.js', 'TypeScript', 'Tailwind', 'Three.js', 'Vercel'],
    thumbnailUrl: '/images/proj-portfolio-2026.jpg',
    gallery: [],
    featured: true,
    sortOrder: 5,
    demoUrl: 'https://hanan-dev-id.vercel.app/',
  },
]

export const skills: Skill[] = [
  { category: 'hard', name: 'Web Development', sortOrder: 1 },
  { category: 'hard', name: 'Programming', sortOrder: 2 },
  { category: 'hard', name: 'Prompt Engineering & AI Integration', sortOrder: 3 },
  { category: 'tools', name: 'VS Code', sortOrder: 1 },
  { category: 'tools', name: 'Git & GitHub', sortOrder: 2 },
  { category: 'soft', name: 'Ketelitian tinggi & daya ingat kuat', sortOrder: 1 },
  { category: 'soft', name: 'Disiplin & manajemen waktu yang baik', sortOrder: 2 },
  { category: 'soft', name: 'Pemecahan masalah (Problem Solving) & berpikir logis', sortOrder: 3 },
  { category: 'soft', name: 'Cepat beradaptasi dengan teknologi baru', sortOrder: 4 },
  { category: 'soft', name: 'Komunikasi lintas bahasa & kerja sama tim', sortOrder: 5 },
]

export const experience: Experience[] = [
  {
    title: 'Pendidikan / Pelatihan Intensif Web Development & Programming',
    org: 'Pondok IT',
    period: '5 bulan',
    description:
      'Menyelesaikan berbagai latihan koding dan proyek pembelajaran selama masa pendidikan di Pondok IT.',
    sortOrder: 1,
  },
]



