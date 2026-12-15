# PRD — Portofolio 3D Interaktif A Hanan Ashrawi Manap

**Versi:** 2.0 (Complete)
**Tanggal:** 2025
**Pemilik Produk:** A Hanan Ashrawi Manap
**Status:** Ready for Development

---

## Daftar Isi

1. Ringkasan Eksekutif
2. Latar Belakang & Tujuan
3. Target Pengguna
4. Stack Teknologi
5. Arsitektur Aplikasi
6. Desain Data (Supabase)
7. Fitur & Section (V1)
8. Desain & Sistem Visual
9. Non-Functional Requirements
10. API Contracts
11. Integrasi & Deployment
12. Milestone & Estimasi
13. Asumsi & Keputusan Default
14. Mapping Konten ke Komponen Nexa
15. Acceptance Criteria
16. Task Breakdown (GitHub Issues)
17. Lampiran — Konten dari Draft Profil
18. Lampiran — SQL Schema Lengkap
19. Lampiran — Struktur File Lengkap

---

## 1. Ringkasan Eksekutif

Portofolio web **dinamis berbasis framework** milik A Hanan Ashrawi Manap (Web Developer & AI Enthusiast) dengan pengalaman **3D + scroll-driven animation** sebagai diferensiasi utama. Konten (profil, proyek, skill, pengalaman) dikelola lewat **Supabase** dan di-deploy ke **Vercel** dengan **Next.js 15 App Router**.

Portofolio ini bukan halaman statis — ia adalah **aplikasi** yang bisa diperbarui tanpa deploy ulang, dan menjadi bukti kemampuan teknis pemiliknya sendiri.

**Diferensiasi utama:**
- Hero interaktif Nexa Canvas (headline editable, mata karakter mengikuti kursor, theme swatches).
- 3D ambient layer (R3F) yang bereaksi terhadap scroll.
- Section Projects dengan 3D parallax tilt.
- Timeline Experience dengan garis yang tumbuh mengikuti scroll.
- Konten dinamis dari Supabase — update tanpa deploy.

---

## 2. Latar Belakang & Tujuan

### 2.1 Masalah
- Portofolio statis sulit diperbarui dan kurang memberi kesan "developer modern".
- Sebagai Web Developer & AI Enthusiast, portofolio adalah **karya bukti kemampuan** — harus terasa seperti aplikasi, bukan dokumen.
- Draft konten sudah ada (profil, skill, 5 proyek, pengalaman) tetapi belum terstruktur untuk aplikasi dinamis.

### 2.2 Tujuan Produk

| # | Tujuan | Metrik Keberhasilan |
|---|---|---|
| G1 | Kesan pertama kuat via hero interaktif + 3D | Time-on-page > 60 detik, scroll depth > 80% |
| G2 | Menyajikan 5 proyek unggulan secara jelas | Semua proyek dapat diakses < 2 klik dari hero |
| G3 | Kontak mudah (email, WA, sosial) | Klik CTA kontak > 5% visitor |
| G4 | Mudah diupdate tanpa deploy ulang | Konten proyek/skill dapat diubah dari Supabase |
| G5 | Performa tetap baik meski 3D | LCP < 2.5s, CLS < 0.1, 60fps desktop |
| G6 | Aksesibel & SEO-friendly | Lighthouse A11y ≥ 95, SEO ≥ 95 |

### 2.3 Non-Goals (V1)
- Tidak ada blog / CMS artikel.
- Tidak ada autentikasi user publik.
- Tidak ada multi-bahasa (bilingual masuk V2).
- Tidak ada dashboard admin penuh (V1 pakai Supabase Table Editor).
- Tidak ada komentar publik atau fitur sosial.
- Tidak ada PWA / offline mode.

### 2.4 Success Metrics (Post-Launch)
- **Traffic:** minimal 50 unique visitors/bulan (dari LinkedIn/GitHub/WA).
- **Engagement:** scroll depth > 80% pada minimal 40% visitor.
- **Conversion:** minimal 3 pesan kontak/bulan.
- **Performance:** Core Web Vitals "Good" di Vercel Speed Insights.
- **Updateability:** konten proyek bisa diubah < 5 menit via Supabase Table Editor.

---

## 3. Target Pengguna

| Persona | Kebutuhan | Perilaku | Prioritas |
|---|---|---|---|
| Recruiter / HR Tech | Cepat menilai skill & pengalaman | Scan cepat, cek proyek, ambil kontak | P0 |
| Klien freelance | Lihat kualitas karya & cara kerja | Fokus ke proyek & CTA kontak | P0 |
| Sesama developer | Inspirasi teknis, koneksi | Eksplorasi interaksi 3D, cek GitHub | P1 |
| Dosen / mentor | Validasi pencapaian | Cek pengalaman Pondok IT & sertifikat | P2 |

### 3.1 User Journey Utama

**Recruiter:**
1. Masuk dari link LinkedIn → landing hero.
2. Lihat headline + bio + stats.
3. Scroll ke Projects → klik 1–2 proyek.
4. Scroll ke Experience → cek Pondok IT.
5. Klik "Contact Me" → kirim pesan atau copy email/WA.

**Klien freelance:**
1. Masuk dari referensi → hero.
2. Scroll cepat ke Projects → lihat kualitas.
3. Baca About → cek nilai & bahasa.
4. Klik CTA WhatsApp/email.

**Developer:**
1. Masuk dari GitHub → hero.
2. Main dengan swatches, edit headline, hover karakter.
3. Cek detail proyek + tech stack.
4. Cek GitHub link → follow/star.

---

## 4. Stack Teknologi

### 4.1 Wajib

| Layer | Teknologi | Versi | Alasan |
|---|---|---|---|
| Framework | Next.js (App Router) | 15.x | SSR/ISR, SEO, RSC, Image Optimization |
| Bahasa | TypeScript | 5.x | Type-safety, skala jangka panjang |
| Runtime | Node.js | 20.x LTS | Kompatibel Vercel |
| Styling | Tailwind CSS | v4 | Konsisten dengan komponen Nexa |
| UI Kit | shadcn/ui | latest | `/components/ui`, helper `cn()` |
| Animasi | motion (Framer Motion) | 11.x | Scroll-driven, sudah dipakai Nexa |
| Smooth scroll | Lenis | 1.x | Scroll halus untuk scroll-driven |
| 3D | @react-three/fiber | 8.x | 3D penuh, kontrol maksimal |
| 3D helpers | @react-three/drei | 9.x | Helper R3F |
| Database | Supabase (Postgres) | latest | Konten dinamis, RLS |
| Storage | Supabase Storage | — | Gambar proyek, avatar, sertifikat |
| Deploy | Vercel | — | Native Next.js, edge functions |
| Ikon | lucide-react | latest | Sudah dipakai Nexa |
| Validasi | zod | 3.x | Validasi input form & env |
| Rate limit | Upstash Redis | — | Proteksi endpoint kontak (opsional) |
| Email | Resend | — | Notifikasi pesan masuk (opsional) |
| Analytics | Vercel Analytics + Speed Insights | — | Observability |

### 4.2 Keputusan 3D

- **Hero utama:** Komponen **Nexa Canvas** (`nexa-canvas-hero.tsx`) sebagai hero interaktif utama.
- **Ambient 3D:** R3F layer di belakang hero (grid 3D / orb / particle) yang bereaksi terhadap scroll dan pointer — *tidak* mengganggu keterbacaan Nexa.
- **Section Projects:** CSS 3D parallax + tilt kartu (lebih ringan daripada R3F penuh).
- **Section Experience:** SVG line + motion `useScroll` untuk garis yang tumbuh.
- **Section lain:** Framer Motion `whileInView` + stagger.

**Alasan tidak pakai R3F di semua section:** bundle size, performa mobile, dan diminishing returns. R3F di hero memberi kesan "wow", sisanya cukup CSS/Motion.

### 4.3 Integrasi Komponen Nexa

`nexa-canvas-hero.tsx` → `/components/ui/nexa-canvas-hero.tsx`.

**Langkah integrasi:**
1. Copy file ke `/components/ui/nexa-canvas-hero.tsx`.
2. Pastikan shadcn tokens tersedia (`background`, `foreground`, `border`, `card`, `ring`).
3. Pastikan font Archivo & Figtree di-load di `app/layout.tsx` via `next/font/google`.
4. Buat wrapper `/components/sections/HeroNexa.tsx` (server component) yang:
   - Fetch `profile` + `stats` dari Supabase.
   - Map ke props Nexa (lihat §14).
   - Render `<Nexa ... />` di dalam `<Suspense>` dengan fallback skeleton.
5. `character` (src, width, height, eyes, pupilSrc, accentMaskSrc) disimpan di kolom JSONB `profile.hero_character`.
6. Jika aset karakter belum ada, `character` di-omit → Nexa tetap jalan tanpa mata live (graceful degradation).

**Contoh wrapper:**

```tsx
// components/sections/HeroNexa.tsx (server component)
import Nexa from '@/components/ui/nexa-canvas-hero'
import { getProfile, getStats } from '@/lib/supabase/queries'

export default async function HeroNexa() {
  const [profile, stats] = await Promise.all([getProfile(), getStats()])
  if (!profile) return null

  const character = profile.hero_character ?? undefined

  return (
    <Nexa
      brand={{ mark: 'AA', name: 'ASHRAWI' }}
      navLinks={[
        { label: 'Home', href: '#home', current: true },
        { label: 'About', href: '#about' },
        { label: 'Skills', href: '#skills' },
        { label: 'Projects', href: '#projects' },
        { label: 'Experience', href: '#experience' },
        { label: 'Contact', href: '#contact' }
      ]}
      status={{ label: 'Open to Internship', href: '#contact' }}
      title={'A HANAN\nASHRAWI'}
      description={profile.bio}
      disciplines={['Web Development', 'AI Integration', 'Prompt Engineering', 'Problem Solving']}
      craftLabel='Focus on'
      primaryAction={{ label: 'See Projects', href: '#projects' }}
      secondaryAction={{ label: 'Contact Me', href: '#contact' }}
      stats={stats}
      character={character}
      greeting='Hi, I am {name}'
    />
  )
}
```

---

## 5. Arsitektur Aplikasi

### 5.1 Struktur Folder

```
portofolio/
├─ app/
│  ├─ layout.tsx                 # Font, LenisProvider, ThemeProvider, Analytics
│  ├─ page.tsx                   # Landing (SSG + ISR revalidate 60s)
│  ├─ globals.css                # Tailwind + shadcn tokens + font vars
│  ├─ projects/
│  │  └─ [slug]/
│  │     ├─ page.tsx             # Detail proyek (ISR)
│  │     └─ opengraph-image.tsx  # OG dinamis per proyek
│  ├─ api/
│  │  └─ contact/
│  │     └─ route.ts             # POST → Supabase + Resend + rate limit
│  ├─ sitemap.ts
│  ├─ robots.ts
│  └─ opengraph-image.tsx        # OG landing
├─ components/
│  ├─ ui/                        # shadcn + nexa-canvas-hero.tsx
│  ├─ sections/
│  │  ├─ HeroNexa.tsx
│  │  ├─ About.tsx
│  │  ├─ Skills.tsx
│  │  ├─ Projects.tsx
│  │  ├─ ProjectCard.tsx
│  │  ├─ Experience.tsx
│  │  ├─ Contact.tsx
│  │  └─ Footer.tsx
│  ├─ three/
│  │  ├─ HeroAmbient.tsx         # R3F scene (grid/orb)
│  │  └─ ScrollReveal3D.tsx      # Wrapper 3D tilt
│  └─ providers/
│     ├─ LenisProvider.tsx
│     └─ ThemeProvider.tsx
├─ lib/
│  ├─ supabase/
│  │  ├─ client.ts               # Browser client
│  │  ├─ server.ts               # Server client (cookies)
│  │  └─ queries.ts              # Typed query helpers
│  ├─ types.ts                   # Database types (generated)
│  ├─ validations.ts             # zod schemas
│  └─ utils.ts                   # cn(), formatters
├─ public/
│  ├─ fonts/                     # (jika self-host)
│  └─ images/                    # fallback images
├─ .env.local
├─ .env.example
├─ next.config.ts
├─ tailwind.config.ts            # (v4 pakai CSS config)
├─ components.json               # shadcn config
├─ tsconfig.json
└─ package.json
```

### 5.2 Rendering Strategy

| Route | Strategy | Revalidate | Catatan |
|---|---|---|---|
| `/` | SSG + ISR | 60s | Fetch profile, stats, projects (featured), skills, experience |
| `/projects/[slug]` | ISR (generateStaticParams) | 300s | Semua slug di-pre-render saat build |
| `/api/contact` | Node runtime | — | Rate limit + validasi + insert |
| OG image | Edge (`next/og`) | — | Dinamis dari nama & role |

### 5.3 Data Flow

```
Supabase Postgres
       │
       ├─► app/page.tsx (server) ──► HeroNexa, About, Skills, Projects, Experience
       │
       ├─► app/projects/[slug]/page.tsx (server) ──► ProjectDetail
       │
       └─► app/api/contact/route.ts (server) ──► INSERT messages + Resend
```

Semua fetch data terjadi di **server component** — tidak ada Supabase key yang bocor ke client (kecuali anon key untuk read-only public, dan itu pun via server).

### 5.4 State Management

- **Server state:** React Server Components + ISR.
- **Client state:** minimal — hanya untuk:
  - Theme (swatch Nexa) → `ThemeProvider` (context) + localStorage.
  - Form contact → `useState` + `react-hook-form` (opsional) + zod.
  - Mobile menu → sudah di-handle Nexa.
- **Tidak perlu** Redux/Zustand untuk V1.

### 5.5 Error Handling

- `app/error.tsx` — global error boundary.
- `app/not-found.tsx` — 404 custom.
- `app/projects/[slug]/not-found.tsx` — 404 proyek.
- `app/loading.tsx` — skeleton landing.
- Setiap fetch Supabase di-wrap try/catch → fallback data kosong + log ke console (server).

---

## 6. Desain Data (Supabase)

### 6.1 Tabel

#### `profile` (single row, id = 1)

| Kolom | Tipe | Nullable | Default | Catatan |
|---|---|---|---|---|
| id | int4 PK | no | 1 | Constraint `id = 1` |
| full_name | text | no | — | A Hanan Ashrawi Manap |
| role | text | no | — | Web Developer and AI Enthusiast |
| bio | text | no | — | 2–3 kalimat |
| email | text | no | — | ashrawyhanan1117@gmail.com |
| phone_wa | text | yes | — | +6287755889669 |
| photo_url | text | yes | — | Supabase Storage URL |
| socials | jsonb | yes | `'{}'` | `{ github, linkedin, ... }` |
| hero_character | jsonb | yes | — | `{ src, width, height, eyes[], accentMaskSrc, pupilSrc }` |
| updated_at | timestamptz | no | now() | |

#### `projects`

| Kolom | Tipe | Nullable | Default | Catatan |
|---|---|---|---|---|
| id | uuid PK | no | gen_random_uuid() | |
| slug | text unique | no | — | `santri-permit`, `lifeup`, `literacy`, `voxly`, `portofolio` |
| title | text | no | — | |
| year | int4 | yes | — | |
| role | text | no | 'Solo Developer' | |
| summary | text | no | — | tujuan proyek (1–2 kalimat) |
| process | text | yes | — | proses pembuatan |
| outcome | text | yes | — | hasil akhir |
| tech_stack | text[] | yes | `'{}'` | |
| thumbnail_url | text | yes | — | Storage |
| gallery | jsonb | yes | `'[]'` | array URL |
| demo_url | text | yes | — | |
| repo_url | text | yes | — | |
| featured | bool | no | false | tampil di hero stats |
| sort_order | int4 | no | 0 | |
| published | bool | no | true | |
| created_at | timestamptz | no | now() | |
| updated_at | timestamptz | no | now() | |

#### `skills`

| Kolom | Tipe | Nullable | Default | Catatan |
|---|---|---|---|---|
| id | uuid PK | no | gen_random_uuid() | |
| category | text | no | — | check: `hard` / `soft` / `tools` |
| name | text | no | — | |
| level | int4 | yes | — | 0–100, opsional |
| sort_order | int4 | no | 0 | |

#### `experience`

| Kolom | Tipe | Nullable | Default | Catatan |
|---|---|---|---|---|
| id | uuid PK | no | gen_random_uuid() | |
| title | text | no | — | |
| org | text | no | — | Pondok IT |
| period | text | no | — | "5 bulan" / "2024" |
| description | text | yes | — | |
| certificate_url | text | yes | — | Storage |
| sort_order | int4 | no | 0 | |

#### `stats`

| Kolom | Tipe | Nullable | Default | Catatan |
|---|---|---|---|---|
| id | uuid PK | no | gen_random_uuid() | |
| label | text | no | — | "Projects" |
| value | text | no | — | "5" atau "5+" |
| caption | text | no | — | "Built solo" |
| icon | text | no | 'folder' | check: `folder` / `calendar` / `globe` |
| sort_order | int4 | no | 0 | |

#### `messages`

| Kolom | Tipe | Nullable | Default | Catatan |
|---|---|---|---|---|
| id | uuid PK | no | gen_random_uuid() | |
| name | text | no | — | |
| email | text | no | — | |
| subject | text | yes | — | |
| message | text | no | — | |
| created_at | timestamptz | no | now() | |
| read | bool | no | false | |

### 6.2 Row Level Security (RLS)

| Tabel | SELECT | INSERT | UPDATE | DELETE |
|---|---|---|---|---|
| `profile` | anon, authenticated | service_role | service_role | service_role |
| `projects` | anon (published=true), authenticated | service_role | service_role | service_role |
| `skills` | anon, authenticated | service_role | service_role | service_role |
| `experience` | anon, authenticated | service_role | service_role | service_role |
| `stats` | anon, authenticated | service_role | service_role | service_role |
| `messages` | service_role | anon (via API only) | service_role | service_role |

**Catatan:** `messages` INSERT tetap lewat `/api/contact` (bukan langsung dari client) agar bisa rate-limit + validasi. RLS INSERT anon bisa di-enable tapi API route pakai service_role untuk insert.

### 6.3 Storage Buckets

| Bucket | Public read | Path pattern | Catatan |
|---|---|---|---|
| `avatars` | yes | `avatar.{ext}` | Foto profil |
| `projects` | yes | `{slug}/thumbnail.{ext}`, `{slug}/gallery-{n}.{ext}` | Gambar proyek |
| `certificates` | yes | `{slug}.{ext}` | Sertifikat |

### 6.4 Indexes

- `projects(slug)` unique — sudah dari constraint.
- `projects(published, sort_order)` — untuk query landing.
- `skills(category, sort_order)` — untuk grouping.
- `messages(created_at desc)` — untuk inbox.

---

## 7. Fitur & Section (V1)

### 7.1 Navigation Bar (dari Nexa)

- Brand: `AA` / `ASHRAWI`.
- Links: Home, About, Skills, Projects, Experience, Contact.
- Status pill: `Open to Internship` → `#contact`.
- Mobile hamburger (built-in Nexa).
- Sticky + blur backdrop (built-in Nexa).

### 7.2 Hero (Nexa Canvas + 3D ambient)

**Konten:**
- Headline: `A HANAN\nASHRAWI` (kata ke-2 accent).
- Description: bio singkat dari `profile.bio`.
- Rotating craft label: `Web Development`, `AI Integration`, `Prompt Engineering`, `Problem Solving`.
- Primary CTA: `See Projects` → `#projects`.
- Secondary CTA: `Contact Me` → `#contact`.
- Stats cards: `5 Projects` / `5 Months Training` / `2025 Portfolio`.
- Character: ilustrasi/foto dengan mata mengikuti kursor (jika aset ada).
- Greeting hover: `Hi, I am A` (dari `greeting` prop).
- Theme swatches: lime (default), violet, sky, coral, rose.

**3D ambient (R3F):**
- Layer di belakang Nexa (`absolute inset-0 -z-10`).
- Scene: grid 3D / orb / particle field.
- Reaksi: parallax terhadap scroll (`useScroll`), subtle rotate terhadap pointer.
- Warna: mengikuti theme accent (via context).
- Performance: `dpr={[1, 2]}`, `frameloop="demand"` saat idle, pause saat tab hidden.
- Fallback: jika WebGL tidak tersedia, render gradient CSS.

**Interaksi:**
- Klik headline → edit (built-in Nexa).
- Hover karakter → greeting.
- Klik swatch → ganti theme (built-in Nexa).
- Tool rail (select, move, marquee, zoom, brush, text, pen) — built-in Nexa, bisa dimatikan via `keyboardShortcuts={false}` jika mengganggu.

### 7.3 About

**Konten:**
- Foto profil (dari `profile.photo_url`).
- Nama lengkap + role.
- Bio lengkap (2–3 kalimat).
- Highlight nilai: integritas, ketelitian, adaptasi (3 kartu/pill).
- Badge: "English proficiency" (dari soft skill "Komunikasi lintas bahasa").
- Social links (GitHub, LinkedIn) — jika ada.

**Animasi:**
- Foto: fade + slide dari kiri (`whileInView`).
- Teks: stagger fade-up.
- Nilai: 3 kartu muncul berurutan.

**Layout:**
- Desktop: 2 kolom (foto kiri, teks kanan).
- Mobile: stack (foto atas, teks bawah).

### 7.4 Skills

**Konten:**
- Tiga grup: **Hard Skills**, **Tools**, **Soft Skills**.
- Hard: Web Development, Programming, Prompt Engineering & AI Integration.
- Tools: VS Code, Git & GitHub.
- Soft: Ketelitian tinggi & daya ingat kuat; Disiplin & manajemen waktu; Problem Solving & berpikir logis; Cepat beradaptasi dengan teknologi baru; Komunikasi lintas bahasa & kerja sama tim.

**Animasi:**
- Kartu grup muncul stagger (`whileInView`).
- Item di dalam grup: stagger lebih halus.
- Soft skills sebagai pill badge dengan hover scale.

**Layout:**
- Desktop: 3 kolom (satu per grup).
- Tablet: 2 kolom (hard+tools, soft full-width).
- Mobile: stack.

### 7.5 Projects (scroll-driven utama)

**Konten:**
- 5 proyek: Santri Permit, LifeUp, Literacy, Voxly, Portofolio.
- Setiap kartu: thumbnail, title, year, summary, tech stack pills, link "View detail".
- Filter by tech (opsional, V1.1).

**Animasi:**
- Grid 3D parallax: kartu tilt mengikuti scroll & pointer (`useScroll` + `useTransform`).
- Kartu muncul stagger saat scroll masuk viewport.
- Hover: lift + glow accent.

**Layout:**
- Desktop: grid 2 kolom (atau 3 jika >= 1280px).
- Tablet: 2 kolom.
- Mobile: 1 kolom.

**Detail page `/projects/[slug]`:**
- Hero proyek: thumbnail besar + title + year + role.
- Meta: tech stack, demo/repo links.
- Summary, process, outcome.
- Galeri (jika ada).
- "Back to projects" link.
- OG image dinamis.

### 7.6 Experience & Achievements

**Konten:**
- Pondok IT — Web Development & Programming Intensive (5 bulan).
- Latihan koding & proyek pembelajaran.
- Sertifikat (jika ada).

**Animasi:**
- Timeline vertikal dengan garis yang tumbuh mengikuti scroll (`useScroll` + `scaleY`).
- Item muncul dari sisi alternatif (kiri/kanan) di desktop, dari bawah di mobile.

**Layout:**
- Desktop: timeline tengah, item kiri/kanan.
- Mobile: timeline kiri, item kanan.

### 7.7 Contact / CTA

**Konten:**
- Form: nama, email, subjek (opsional), pesan.
- Direct: `mailto:ashrawyhanan1117@gmail.com`, `wa.me/6287755889669`.
- Social links (GitHub, LinkedIn).
- Kalimat penutup: "Terima kasih telah melihat portofolio saya. Saya selalu antusias untuk belajar hal baru dan terbuka untuk kesempatan magang maupun proyek kolaborasi."

**Form behavior:**
- Validasi client (zod + react-hook-form) + server (zod).
- Submit → POST `/api/contact`.
- Loading state: tombol disabled + spinner.
- Success: toast "Pesan terkirim!".
- Error: toast error + pesan.
- Rate limit: 5/menit/IP (Upstash) atau 3/menit (in-memory fallback).

**Layout:**
- Desktop: 2 kolom (form kiri, info kontak kanan).
- Mobile: stack.

### 7.8 Footer

- Copyright: `© 2025 A Hanan Ashrawi Manap`.
- Quick links: Home, Projects, Contact.
- Social links.
- "Built with Next.js · Supabase · Vercel".

---

## 8. Desain & Sistem Visual

### 8.1 Theme Tokens (shadcn)

| Token | Dark (default) | Light (opsional) |
|---|---|---|
| `--background` | `#0a0a0a` | `#ffffff` |
| `--foreground` | `#fafafa` | `#0a0a0a` |
| `--card` | `#141414` | `#f5f5f5` |
| `--border` | `#262626` | `#e5e5e5` |
| `--ring` | accent | accent |
| `--accent` (Nexa) | `#c6f432` (lime) | sama |

### 8.2 Tipografi

- **Display:** Archivo (weights 700, 900) — headline.
- **Body:** Figtree (weights 400, 500, 600) — semua teks lain.
- **Load:** `next/font/google`, `display: 'swap'`, subset latin.
- **Scale:**
  - H1 (hero): clamp(2.6rem, 16.5cqw, 5.75rem) mobile; clamp(3.25rem, 6.9cqw, 11rem) desktop (dari Nexa).
  - H2 (section): 2rem–3rem.
  - Body: 1rem–1.125rem.
  - Small: 0.875rem.

### 8.3 Warna Accent

Default: lime `#c6f432` (ink `#0b0d05`).
Alternatif (Nexa themes): violet `#a78bfa`, sky `#5ccbff`, coral `#ff7a59`, rose `#ff6fb5`.

Theme dipilih user via swatch Nexa → disimpan di localStorage → dipakai di seluruh halaman via CSS variable `--nx-accent`.

### 8.4 Motion

- **Lenis:** smooth scroll global, `lerp: 0.1`, `duration: 1.2`.
- **Section reveal:** `whileInView={{ opacity: 1, y: 0 }}`, `initial={{ opacity: 0, y: 24 }}`, `viewport={{ once: true, amount: 0.3 }}`.
- **Stagger:** `transition={{ staggerChildren: 0.08 }}`.
- **3D hero:** R3F + `useScroll` parallax.
- **Reduced motion:** semua animasi cek `prefers-reduced-motion` → disable atau fade-only.

### 8.5 Responsif

Breakpoint (Tailwind default):
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

Mobile-first. Test di 360px, 390px, 768px, 1024px, 1440px, 1920px.

### 8.6 Ikonografi

- `lucide-react` untuk semua ikon UI.
- Ikon stat cards: folder, calendar, globe (dari Nexa).
- Social: GitHub, LinkedIn, Mail, MessageCircle (WA).

---

## 9. Non-Functional Requirements

### 9.1 Performa

| Metrik | Target | Cara |
|---|---|---|
| LCP | < 2.5s (4G) | Hero image preload, font swap, 3D lazy |
| CLS | < 0.1 | Fixed aspect ratio, skeleton |
| INP | < 200ms | Minimal client JS |
| FPS (desktop) | 60fps | R3F `dpr={[1,2]}`, `frameloop="demand"` |
| FPS (mobile) | 30fps+ | Reduce particle count, disable 3D if low-end |
| Bundle (initial) | < 200KB gzip | Dynamic import 3D, tree-shake |
| Lighthouse Perf | ≥ 85 (mobile) | Audit rutin |

**Optimasi:**
- `next/image` untuk semua gambar (Supabase Storage URL).
- `dynamic(() => import(...), { ssr: false })` untuk R3F scene.
- `next/font` untuk Archivo & Figtree.
- Supabase image transformation (`?width=...&quality=...`) untuk thumbnail.
- Lazy-load section di bawah fold (jika perlu).

### 9.2 Aksesibilitas

- WCAG 2.1 AA.
- Keyboard nav: semua interaktif reachable via Tab.
- Fokus terlihat: `focus-visible:ring-2`.
- `aria-label` untuk ikon-only button.
- `aria-current="page"` untuk nav aktif.
- Kontras ≥ 4.5:1 (text), ≥ 3:1 (large text).
- Reduced motion: disable 3D & scroll anim.
- Screen reader: heading hierarchy benar (h1 → h2 → h3).
- Form: label + error message terasosiasi (`aria-describedby`).
- Skip to content link.

### 9.3 SEO

- Metadata per halaman (`generateMetadata`).
- OG image dinamis (`next/og`) untuk landing & proyek.
- Twitter card.
- Sitemap (`app/sitemap.ts`).
- Robots (`app/robots.ts`).
- JSON-LD `Person` di landing.
- Canonical URL.
- Bahasa: `lang="id"` (atau `en` jika English).

### 9.4 Keamanan

- RLS Supabase aktif di semua tabel.
- Service role key hanya di server (`SUPABASE_SERVICE_ROLE_KEY`, tidak `NEXT_PUBLIC_`).
- Anon key aman di client (read-only public).
- Rate limit `/api/contact`: 5/menit/IP (Upstash) atau 3/menit (in-memory).
- Validasi zod di client + server.
- Sanitasi input (strip HTML, max length).
- CORS: hanya origin sendiri.
- CSP header (opsional, via `next.config.ts`).
- Honeypot field di form (anti-bot).
- Tidak ada secret di client bundle.

### 9.5 Keandalan

- ISR fallback: jika Supabase down, tampilkan data cached terakhir.
- Error boundary global + per section.
- Loading skeleton untuk setiap section.
- Retry fetch Supabase (1x) di server.
- Health check endpoint (opsional): `/api/health`.

### 9.6 Browser Support

- Chrome/Edge: 2 versi terakhir.
- Safari: 2 versi terakhir (iOS Safari 16+).
- Firefox: 2 versi terakhir.
- Android Chrome: 2 versi terakhir.
- Tidak support IE.

### 9.7 Observability

- Vercel Analytics (page views, referrers).
- Vercel Speed Insights (Core Web Vitals).
- Error log: Vercel Functions log + console.error di server.
- (Opsional) Sentry untuk error tracking.

---

## 10. API Contracts

### 10.1 `POST /api/contact`

**Request:**
```json
{
  "name": "string (2–100)",
  "email": "string (valid email)",
  "subject": "string (0–150, opsional)",
  "message": "string (10–2000)",
  "honeypot": "string (harus kosong)"
}
```

**Validasi (zod):**
```ts
const contactSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  subject: z.string().max(150).optional(),
  message: z.string().min(10).max(2000),
  honeypot: z.string().max(0) // harus kosong
})
```

**Response sukses (200):**
```json
{ "ok": true, "id": "uuid" }
```

**Response error:**
- `400` — validasi gagal: `{ "ok": false, "error": "VALIDATION_ERROR", "details": {...} }`
- `429` — rate limit: `{ "ok": false, "error": "RATE_LIMITED", "retryAfter": 60 }`
- `500` — server error: `{ "ok": false, "error": "INTERNAL_ERROR" }`

**Rate limit:**
- Key: IP (`x-forwarded-for`).
- Limit: 5 request / 60 detik.
- Storage: Upstash Redis (jika ada) atau in-memory Map (fallback, per-instance).

**Side effects:**
1. INSERT ke `messages` (service role).
2. (Opsional) Kirim email via Resend ke `ashrawyhanan1117@gmail.com`.
3. Log ke console (server).

### 10.2 Supabase Queries (`lib/supabase/queries.ts`)

```ts
export async function getProfile(): Promise<Profile | null>
export async function getStats(): Promise<Stat[]>
export async function getProjects(opts?: { featured?: boolean }): Promise<Project[]>
export async function getProjectBySlug(slug: string): Promise<Project | null>
export async function getSkills(): Promise<Skill[]>
export async function getExperience(): Promise<Experience[]>
```

Semua query:
- Pakai server client (anon key, RLS SELECT public).
- `try/catch` → return null/[] + `console.error`.
- Type-safe via generated Database types (`supabase gen types typescript`).

---

## 11. Integrasi & Deployment

### 11.1 Setup Supabase

1. Buat project baru, region **Singapore**.
2. Jalankan SQL schema (§18) di SQL Editor.
3. Enable RLS + policies (§6.2).
4. Buat storage buckets + policies (§6.3).
5. Seed data (§18.2).
6. Generate types: `npx supabase gen types typescript --project-id <id> > lib/types.ts`.

### 11.2 Env Vars

**`.env.example`:**
```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
RESEND_API_KEY=
CONTACT_EMAIL_TO=ashrawyhanan1117@gmail.com
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app
```

**Vercel:**
- Set semua env vars di Project Settings → Environment Variables.
- `SUPABASE_SERVICE_ROLE_KEY`, `RESEND_API_KEY`, `UPSTASH_*` → server-only (tidak `NEXT_PUBLIC_`).
- `NEXT_PUBLIC_*` → aman di client.

### 11.3 CI/CD

- Repo GitHub: `portofolio`.
- Branch `main` → production deploy.
- PR → preview deploy.
- GitHub Actions (opsional): lint + typecheck + build di PR.

### 11.4 Domain

- Default: `*.vercel.app`.
- Custom domain (opsional): beli di Namecheap/Cloudflare, arahkan DNS ke Vercel.

### 11.5 Post-Deploy Checklist

- [ ] Landing page load < 2.5s.
- [ ] Semua section tampil.
- [ ] 5 proyek muncul.
- [ ] Detail proyek bisa diakses.
- [ ] Form contact sukses kirim.
- [ ] Email notif masuk (jika Resend aktif).
- [ ] RLS: anon tidak bisa SELECT `messages`.
- [ ] OG image muncul di WhatsApp/LinkedIn.
- [ ] Lighthouse audit.
- [ ] Mobile test (iOS Safari, Android Chrome).

---

## 12. Milestone & Estimasi

| Fase | Deliverable | Estimasi | Dependensi |
|---|---|---|---|
| **M0** | Setup Next.js + Tailwind + shadcn + Supabase + repo + env | 1 hari | — |
| **M1** | Skema DB + RLS + Storage + seed 5 proyek + generate types | 1–2 hari | M0 |
| **M2** | Integrasi Nexa hero + wrapper fetch Supabase + font | 1–2 hari | M1 |
| **M3** | 3D ambient (R3F) + Lenis + scroll animasi | 2–3 hari | M2 |
| **M4** | Sections About, Skills, Experience, Contact + form API | 2–3 hari | M2 |
| **M5** | Halaman detail proyek + SEO + OG dinamis + sitemap | 1–2 hari | M4 |
| **M6** | QA (a11y, perf, mobile) + deploy + post-deploy checklist | 1–2 hari | M3, M4, M5 |
| **Total** | | **~9–15 hari kerja** | |

**Buffer:** +2 hari untuk revisi desain / bug fix.

---

## 13. Asumsi & Keputusan Default

| # | Topik | Keputusan | Alasan |
|---|---|---|---|
| 1 | 3D library | R3F untuk ambient hero; CSS 3D untuk Projects | Balance performa & wow |
| 2 | Hero utama | Nexa Canvas | Sudah diberikan, interaktif, aksesibel |
| 3 | Bahasa | Indonesia | Target lokal + recruiter lokal |
| 4 | Tema | Dark-first, light opsional | Portofolio dev |
| 5 | Form kontak | Supabase + Resend | Simpel, bisa di-upgrade |
| 6 | Admin | Supabase Table Editor | V1 cukup, V2 bisa dashboard |
| 7 | Analytics | Vercel Analytics + Speed Insights | Native, gratis |
| 8 | Blog | Tidak ada di V1 | Fokus portofolio |
| 9 | Stat cards | `5 Projects` / `5 Months Training` / `2025` | Dari draft |
| 10 | Karakter Nexa | Placeholder sampai aset tersedia | Graceful degradation |
| 11 | Social links | Placeholder `#` sampai URL diisi | Mudah diupdate di Supabase |
| 12 | Data seed | 5 proyek dari dokumen | Detail diisi saat implementasi |
| 13 | Font | Archivo + Figtree | Sesuai Nexa |
| 14 | Accent default | Lime `#c6f432` | Sesuai Nexa |
| 15 | Rate limit | Upstash (jika ada) + in-memory fallback | Simpel, aman |
| 16 | Email notif | Resend (opsional) | Bisa dimatikan jika tidak ada key |

**Yang masih perlu diisi saat implementasi:**
- URL GitHub & LinkedIn (masukkan ke `profile.socials`).
- Aset ilustrasi karakter (src, pupilSrc, accentMaskSrc, eyes geometry) — jika tidak ada, mata live di-skip.
- Foto profil (`avatars` bucket).
- Detail proyek (process, outcome, tech stack, demo/repo links).
- Custom domain (opsional).

---

## 14. Mapping Konten ke Komponen Nexa

| Prop Nexa | Nilai | Sumber |
|---|---|---|
| `brand` | `{ mark: 'AA', name: 'ASHRAWI' }` | Static |
| `navLinks` | Home, About, Skills, Projects, Experience, Contact | Static |
| `status` | `{ label: 'Open to Internship', href: '#contact' }` | Static |
| `title` | `'A HANAN\nASHRAWI'` | Static (atau dari `profile.full_name`) |
| `description` | Bio singkat | `profile.bio` |
| `disciplines` | `['Web Development','AI Integration','Prompt Engineering','Problem Solving']` | Static / dari `skills` |
| `craftLabel` | `'Focus on'` | Static |
| `primaryAction` | `{ label: 'See Projects', href: '#projects' }` | Static |
| `secondaryAction` | `{ label: 'Contact Me', href: '#contact' }` | Static |
| `stats` | 5 Projects / 5 Months Training / 2025 | `stats` table |
| `character` | `{ src, width, height, eyes, pupilSrc, accentMaskSrc }` | `profile.hero_character` |
| `themes` | default lime/violet/sky/coral/rose | Static (Nexa default) |
| `greeting` | `'Hi, I am {name}'` | Static |
| `canvasLabel` | `'Portfolio 2025'` | Static |
| `keyboardShortcuts` | `true` (default) | Static |
| `reducedMotion` | `undefined` (ikuti OS) | — |

---

## 15. Acceptance Criteria

### 15.1 Functional

- [ ] `next build` sukses tanpa error TypeScript.
- [ ] `next lint` sukses tanpa error.
- [ ] Landing page bisa diakses di `/`.
- [ ] Semua section (Hero, About, Skills, Projects, Experience, Contact, Footer) tampil.
- [ ] Hero Nexa menerima data dari Supabase (bukan hardcoded).
- [ ] 5 proyek muncul di section Projects.
- [ ] Klik proyek → `/projects/[slug]` menampilkan detail.
- [ ] Detail proyek menampilkan summary, process, outcome, tech stack, links.
- [ ] Form contact menyimpan ke Supabase `messages`.
- [ ] Form contact mengirim email (jika Resend aktif).
- [ ] Form contact menampilkan success/error toast.
- [ ] Rate limit form contact bekerja (429 setelah 5 request).
- [ ] Theme swatch Nexa mengganti accent di seluruh halaman.
- [ ] Edit headline Nexa bekerja.
- [ ] Mata karakter mengikuti kursor (jika aset ada).
- [ ] Mobile menu bekerja.
- [ ] Social links mengarah ke URL yang benar.
- [ ] WhatsApp link membuka `wa.me/6287755889669`.
- [ ] Email link membuka `mailto:ashrawyhanan1117@gmail.com`.

### 15.2 Non-Functional

- [ ] Lighthouse Performance ≥ 85 (mobile).
- [ ] Lighthouse Accessibility ≥ 95.
- [ ] Lighthouse SEO ≥ 95.
- [ ] LCP < 2.5s (4G).
- [ ] CLS < 0.1.
- [ ] INP < 200ms.
- [ ] 60fps di desktop (Chrome).
- [ ] 30fps+ di mobile (mid-range Android).
- [ ] Keyboard nav: semua interaktif reachable.
- [ ] Fokus terlihat di semua elemen interaktif.
- [ ] `prefers-reduced-motion: reduce` menonaktifkan 3D & scroll anim.
- [ ] Kontras warna ≥ 4.5:1.
- [ ] Responsive dari 360px sampai 1920px.
- [ ] Tidak ada console error di production.
- [ ] RLS aktif: anon key tidak bisa SELECT `messages`.
- [ ] Service role key tidak ada di client bundle.
- [ ] OG image muncul di WhatsApp/LinkedIn/Twitter.
- [ ] Sitemap & robots accessible.
- [ ] JSON-LD `Person` valid.
- [ ] Deploy ke Vercel sukses.
- [ ] Preview deploy di PR bekerja.

### 15.3 Content

- [ ] Nama lengkap benar: A Hanan Ashrawi Manap.
- [ ] Role benar: Web Developer and AI Enthusiast.
- [ ] Bio 2–3 kalimat sesuai draft.
- [ ] Email benar: ashrawyhanan1117@gmail.com.
- [ ] WA benar: +6287755889669.
- [ ] 5 proyek dengan judul benar: Santri Permit, LifeUp, Literacy, Voxly, Portofolio.
- [ ] Pengalaman Pondok IT (5 bulan) tampil.
- [ ] Soft skills lengkap sesuai draft.
- [ ] CTA penutup tampil di Contact.

---

## 16. Task Breakdown (GitHub Issues)

### M0 — Setup (1 hari)

- [ ] **#1** Init Next.js 15 + TypeScript + Tailwind v4
- [ ] **#2** Setup shadcn/ui + `components.json`
- [ ] **#3** Setup Supabase project + env vars
- [ ] **#4** Setup repo GitHub + Vercel project
- [ ] **#5** Setup font Archivo + Figtree
- [ ] **#6** Setup Lenis provider
- [ ] **#7** Setup ThemeProvider (accent color)

### M1 — Database (1–2 hari)

- [ ] **#8** Buat tabel `profile`, `projects`, `skills`, `experience`, `stats`, `messages`
- [ ] **#9** Enable RLS + policies
- [ ] **#10** Buat storage buckets + policies
- [ ] **#11** Seed data: profile, 5 proyek, skills, experience, stats
- [ ] **#12** Generate TypeScript types (`lib/types.ts`)
- [ ] **#13** Buat query helpers (`lib/supabase/queries.ts`)

### M2 — Hero Nexa (1–2 hari)

- [ ] **#14** Copy `nexa-canvas-hero.tsx` ke `components/ui/`
- [ ] **#15** Buat wrapper `HeroNexa.tsx` (server component)
- [ ] **#16** Map data Supabase → props Nexa
- [ ] **#17** Handle `character` optional (graceful degradation)
- [ ] **#18** Test hero di desktop & mobile

### M3 — 3D & Motion (2–3 hari)

- [ ] **#19** Setup R3F + Drei
- [ ] **#20** Buat `HeroAmbient.tsx` (grid/orb scene)
- [ ] **#21** Integrasi parallax scroll (`useScroll`)
- [ ] **#22** Integrasi pointer reaction
- [ ] **#23** Performance tuning (dpr, frameloop, pause hidden)
- [ ] **#24** Fallback WebGL tidak tersedia
- [ ] **#25** Reduced motion handling

### M4 — Sections (2–3 hari)

- [ ] **#26** `About.tsx` + animasi
- [ ] **#27** `Skills.tsx` (3 grup) + animasi
- [ ] **#28** `Projects.tsx` (grid 3D parallax) + animasi
- [ ] **#29** `Experience.tsx` (timeline scroll-driven)
- [ ] **#30** `Contact.tsx` (form + direct links)
- [ ] **#31** `Footer.tsx`
- [ ] **#32** `POST /api/contact` route handler
- [ ] **#33** Rate limit (Upstash / in-memory)
- [ ] **#34** Resend email integration (opsional)
- [ ] **#35** Validasi zod (client + server)
- [ ] **#36** Honeypot field

### M5 — Detail Proyek & SEO (1–2 hari)

- [ ] **#37** `app/projects/[slug]/page.tsx`
- [ ] **#38** `generateStaticParams` untuk 5 slug
- [ ] **#39** `generateMetadata` per proyek
- [ ] **#40** OG image dinamis landing (`app/opengraph-image.tsx`)
- [ ] **#41** OG image dinamis proyek (`app/projects/[slug]/opengraph-image.tsx`)
- [ ] **#42** `sitemap.ts`
- [ ] **#43** `robots.ts`
- [ ] **#44** JSON-LD `Person`
- [ ] **#45** 404 page custom

### M6 — QA & Deploy (1–2 hari)

- [ ] **#46** Lighthouse audit (mobile + desktop)
- [ ] **#47** A11y audit (keyboard, screen reader)
- [ ] **#48** Mobile test (iOS Safari, Android Chrome)
- [ ] **#49** Reduced motion test
- [ ] **#50** RLS test (anon tidak bisa SELECT messages)
- [ ] **#51** Deploy production
- [ ] **#52** Post-deploy checklist
- [ ] **#53** Setup Vercel Analytics + Speed Insights
- [ ] **#54** (Opsional) Custom domain

---

## 17. Lampiran — Konten dari Draft Profil

### 17.1 Profil

- **Nama lengkap:** A Hanan Ashrawi Manap
- **Peran:** Web Developer and AI Enthusiast
- **Bio:** Web Developer dan AI Enthusiast yang gemar mengeksplorasi kecerdasan buatan serta pengembangan aplikasi web modern. Berbekal penguasaan bahasa Inggris yang baik, saya membawa nilai integritas, ketelitian, dan kemampuan adaptasi ke dalam setiap proyek yang saya kerjakan.
- **Email:** ashrawyhanan1117@gmail.com
- **HP/WA:** +6287755889669

### 17.2 Hard Skills

- Web Development
- Programming
- Prompt Engineering & AI Integration

### 17.3 Tools

- VS Code
- Git & GitHub

### 17.4 Soft Skills

- Ketelitian tinggi & daya ingat kuat
- Disiplin & manajemen waktu yang baik
- Pemecahan masalah (Problem Solving) & berpikir logis
- Cepat beradaptasi dengan teknologi baru
- Komunikasi lintas bahasa & kerja sama tim

### 17.5 Proyek (Solo Developer)

| # | Judul | Deskripsi | Tahun |
|---|---|---|---|
| 1 | Santri Permit | Perizinan santri | — |
| 2 | LifeUp | Habit creation | — |
| 3 | Literacy | Baca buku | — |
| 4 | Voxly | English learning | — |
| 5 | Portofolio | Portofolio pribadi | 2025 |

**Tujuan proyek:** Membuat aplikasi untuk memudahkan orang lain dalam menyelesaikan masalah.

**Proses:** Merancang tampilan antarmuka (UI), membangun struktur halaman menggunakan HTML, CSS, dan JavaScript, serta menghubungkannya dengan database sederhana.

### 17.6 Pengalaman

- Pendidikan / Pelatihan Intensif Web Development & Programming di Pondok IT (5 bulan).
- Menyelesaikan berbagai latihan koding dan proyek pembelajaran selama masa pendidikan di Pondok IT.

### 17.7 CTA Penutup

"Terima kasih telah melihat portofolio saya. Saya selalu antusias untuk belajar hal baru dan terbuka untuk kesempatan magang maupun proyek kolaborasi. Silakan hubungi saya kapan saja melalui:"

- Email: ashrawyhanan1117@gmail.com
- WhatsApp: +6287755889669
- GitHub / LinkedIn: [link akun]

---

## 18. Lampiran — SQL Schema Lengkap

### 18.1 Schema

```sql
-- ============================================================================
-- PORTFOLIO SCHEMA — A Hanan Ashrawi Manap
-- ============================================================================

-- Enable UUID
create extension if not exists "pgcrypto";

-- ----------------------------------------------------------------------------
-- profile (single row)
-- ----------------------------------------------------------------------------
create table if not exists public.profile (
  id int4 primary key default 1 check (id = 1),
  full_name text not null,
  role text not null,
  bio text not null,
  email text not null,
  phone_wa text,
  photo_url text,
  socials jsonb not null default '{}'::jsonb,
  hero_character jsonb,
  updated_at timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- projects
-- ----------------------------------------------------------------------------
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  year int4,
  role text not null default 'Solo Developer',
  summary text not null,
  process text,
  outcome text,
  tech_stack text[] not null default '{}',
  thumbnail_url text,
  gallery jsonb not null default '[]'::jsonb,
  demo_url text,
  repo_url text,
  featured bool not null default false,
  sort_order int4 not null default 0,
  published bool not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists projects_published_sort_idx
  on public.projects (published, sort_order);

-- ----------------------------------------------------------------------------
-- skills
-- ----------------------------------------------------------------------------
create table if not exists public.skills (
  id uuid primary key default gen_random_uuid(),
  category text not null check (category in ('hard', 'soft', 'tools')),
  name text not null,
  level int4 check (level is null or (level >= 0 and level <= 100)),
  sort_order int4 not null default 0
);

create index if not exists skills_category_sort_idx
  on public.skills (category, sort_order);

-- ----------------------------------------------------------------------------
-- experience
-- ----------------------------------------------------------------------------
create table if not exists public.experience (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  org text not null,
  period text not null,
  description text,
  certificate_url text,
  sort_order int4 not null default 0
);

-- ----------------------------------------------------------------------------
-- stats
-- ----------------------------------------------------------------------------
create table if not exists public.stats (
  id uuid primary key default gen_random_uuid(),
  label text not null,
  value text not null,
  caption text not null,
  icon text not null default 'folder' check (icon in ('folder', 'calendar', 'globe')),
  sort_order int4 not null default 0
);

-- ----------------------------------------------------------------------------
-- messages
-- ----------------------------------------------------------------------------
create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text,
  message text not null,
  created_at timestamptz not null default now(),
  read bool not null default false
);

create index if not exists messages_created_at_idx
  on public.messages (created_at desc);

-- ----------------------------------------------------------------------------
-- updated_at trigger
-- ----------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists profile_set_updated_at on public.profile;
create trigger profile_set_updated_at
  before update on public.profile
  for each row execute function public.set_updated_at();

drop trigger if exists projects_set_updated_at on public.projects;
create trigger projects_set_updated_at
  before update on public.projects
  for each row execute function public.set_updated_at();
```

### 18.2 RLS Policies

```sql
-- ============================================================================
-- RLS
-- ============================================================================

alter table public.profile enable row level security;
alter table public.projects enable row level security;
alter table public.skills enable row level security;
alter table public.experience enable row level security;
alter table public.stats enable row level security;
alter table public.messages enable row level security;

-- profile: public read
create policy "profile_select_public"
  on public.profile for select
  to anon, authenticated
  using (true);

-- projects: public read published only
create policy "projects_select_published"
  on public.projects for select
  to anon, authenticated
  using (published = true);

-- skills: public read
create policy "skills_select_public"
  on public.skills for select
  to anon, authenticated
  using (true);

-- experience: public read
create policy "experience_select_public"
  on public.experience for select
  to anon, authenticated
  using (true);

-- stats: public read
create policy "stats_select_public"
  on public.stats for select
  to anon, authenticated
  using (true);

-- messages: no public select; insert via service role in API route
-- (service_role bypasses RLS)
```

### 18.3 Storage Policies

```sql
-- ============================================================================
-- STORAGE
-- ============================================================================

insert into storage.buckets (id, name, public)
values
  ('avatars', 'avatars', true),
  ('projects', 'projects', true),
  ('certificates', 'certificates', true)
on conflict (id) do nothing;

-- Public read for all three buckets
create policy "avatars_public_read"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'avatars');

create policy "projects_public_read"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'projects');

create policy "certificates_public_read"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'certificates');

-- Write only via service role (no anon/authenticated write policies)
```

### 18.4 Seed Data

```sql
-- ============================================================================
-- SEED
-- ============================================================================

-- profile
insert into public.profile (
  id, full_name, role, bio, email, phone_wa, socials
) values (
  1,
  'A Hanan Ashrawi Manap',
  'Web Developer and AI Enthusiast',
  'Web Developer dan AI Enthusiast yang gemar mengeksplorasi kecerdasan buatan serta pengembangan aplikasi web modern. Berbekal penguasaan bahasa Inggris yang baik, saya membawa nilai integritas, ketelitian, dan kemampuan adaptasi ke dalam setiap proyek yang saya kerjakan.',
  'ashrawyhanan1117@gmail.com',
  '+6287755889669',
  '{}'::jsonb
) on conflict (id) do update set
  full_name = excluded.full_name,
  role = excluded.role,
  bio = excluded.bio,
  email = excluded.email,
  phone_wa = excluded.phone_wa;

-- projects
insert into public.projects (slug, title, year, role, summary, process, outcome, tech_stack, featured, sort_order)
values
  ('santri-permit', 'Santri Permit', 2024, 'Solo Developer',
   'Aplikasi perizinan santri untuk memudahkan pengelolaan izin keluar-masuk pondok.',
   'Merancang UI, membangun struktur halaman dengan HTML/CSS/JS, menghubungkan dengan database sederhana.',
   'Aplikasi berjalan dengan alur perizinan yang jelas dan mudah digunakan.',
   array['HTML', 'CSS', 'JavaScript'], true, 1),
  ('lifeup', 'LifeUp', 2024, 'Solo Developer',
   'Aplikasi habit creation untuk membantu pengguna membangun kebiasaan baik.',
   'Merancang UI, membangun struktur halaman dengan HTML/CSS/JS, menghubungkan dengan database sederhana.',
   'Aplikasi berjalan dengan fitur pelacakan kebiasaan harian.',
   array['HTML', 'CSS', 'JavaScript'], true, 2),
  ('literacy', 'Literacy', 2024, 'Solo Developer',
   'Aplikasi baca buku untuk membantu pengguna mengelola reading list.',
   'Merancang UI, membangun struktur halaman dengan HTML/CSS/JS, menghubungkan dengan database sederhana.',
   'Aplikasi berjalan dengan fitur daftar buku dan progres baca.',
   array['HTML', 'CSS', 'JavaScript'], true, 3),
  ('voxly', 'Voxly', 2024, 'Solo Developer',
   'Aplikasi English learning untuk membantu pengguna belajar bahasa Inggris.',
   'Merancang UI, membangun struktur halaman dengan HTML/CSS/JS, menghubungkan dengan database sederhana.',
   'Aplikasi berjalan dengan fitur latihan kosakata dan kuis.',
   array['HTML', 'CSS', 'JavaScript'], true, 4),
  ('portofolio', 'Portofolio', 2025, 'Solo Developer',
   'Portofolio pribadi yang menampilkan profil, skill, proyek, dan pengalaman.',
   'Merancang UI, membangun dengan Next.js + Tailwind + Supabase, deploy ke Vercel.',
   'Portofolio live dengan konten dinamis dan pengalaman 3D interaktif.',
   array['Next.js', 'TypeScript', 'Tailwind', 'Supabase', 'Vercel'], true, 5)
on conflict (slug) do nothing;

-- skills (hard)
insert into public.skills (category, name, sort_order) values
  ('hard', 'Web Development', 1),
  ('hard', 'Programming', 2),
  ('hard', 'Prompt Engineering & AI Integration', 3)
on conflict do nothing;

-- skills (tools)
insert into public.skills (category, name, sort_order) values
  ('tools', 'VS Code', 1),
  ('tools', 'Git & GitHub', 2)
on conflict do nothing;

-- skills (soft)
insert into public.skills (category, name, sort_order) values
  ('soft', 'Ketelitian tinggi & daya ingat kuat', 1),
  ('soft', 'Disiplin & manajemen waktu yang baik', 2),
  ('soft', 'Pemecahan masalah (Problem Solving) & berpikir logis', 3),
  ('soft', 'Cepat beradaptasi dengan teknologi baru', 4),
  ('soft', 'Komunikasi lintas bahasa & kerja sama tim', 5)
on conflict do nothing;

-- experience
insert into public.experience (title, org, period, description, sort_order) values
  ('Pendidikan / Pelatihan Intensif Web Development & Programming',
   'Pondok IT', '5 bulan',
   'Menyelesaikan berbagai latihan koding dan proyek pembelajaran selama masa pendidikan di Pondok IT.',
   1)
on conflict do nothing;

-- stats
insert into public.stats (label, value, caption, icon, sort_order) values
  ('Projects', '5', 'Built solo', 'folder', 1),
  ('Training', '05', 'Months at Pondok IT', 'calendar', 2),
  ('Year', '2025', 'Portfolio edition', 'globe', 3)
on conflict do nothing;
```

---

## 19. Lampiran — Struktur File Lengkap

```
portofolio/
├─ app/
│  ├─ layout.tsx
│  ├─ page.tsx
│  ├─ globals.css
│  ├─ loading.tsx
│  ├─ error.tsx
│  ├─ not-found.tsx
│  ├─ sitemap.ts
│  ├─ robots.ts
│  ├─ opengraph-image.tsx
│  ├─ projects/
│  │  └─ [slug]/
│  │     ├─ page.tsx
│  │     ├─ not-found.tsx
│  │     └─ opengraph-image.tsx
│  └─ api/
│     └─ contact/
│        └─ route.ts
├─ components/
│  ├─ ui/
│  │  ├─ button.tsx
│  │  ├─ input.tsx
│  │  ├─ textarea.tsx
│  │  ├─ toast.tsx
│  │  ├─ toaster.tsx
│  │  └─ nexa-canvas-hero.tsx
│  ├─ sections/
│  │  ├─ HeroNexa.tsx
│  │  ├─ About.tsx
│  │  ├─ Skills.tsx
│  │  ├─ Projects.tsx
│  │  ├─ ProjectCard.tsx
│  │  ├─ Experience.tsx
│  │  ├─ Contact.tsx
│  │  └─ Footer.tsx
│  ├─ three/
│  │  ├─ HeroAmbient.tsx
│  │  └─ ScrollReveal3D.tsx
│  └─ providers/
│     ├─ LenisProvider.tsx
│     └─ ThemeProvider.tsx
├─ lib/
│  ├─ supabase/
│  │  ├─ client.ts
│  │  ├─ server.ts
│  │  └─ queries.ts
│  ├─ types.ts
│  ├─ validations.ts
│  ├─ rate-limit.ts
│  ├─ email.ts
│  └─ utils.ts
├─ public/
│  └─ images/
├─ .env.example
├─ .env.local
├─ .gitignore
├─ components.json
├─ next.config.ts
├─ package.json
├─ postcss.config.mjs
├─ tailwind.config.ts
├─ tsconfig.json
└─ README.md
```

---

## 20. Referensi

- Komponen Nexa: `nexa-canvas-hero.tsx` (diberikan)
- Next.js App Router: https://nextjs.org/docs/app
- Supabase: https://supabase.com/docs
- Vercel: https://vercel.com/docs
- shadcn/ui: https://ui.shadcn.com
- motion: https://motion.dev
- Lenis: https://lenis.darkroom.engineering
- React Three Fiber: https://docs.pmnd.rs/react-three-fiber

---

**— END OF PRD —**