# Portfolio P1 (local-first) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Portofolio 3D scroll-driven A Hanan Ashrawi Manap berjalan sebagai aplikasi Next.js dengan konten lokal bertipe dan form kontak fungsional tanpa backend.

**Architecture:** Next.js 15 App Router, semua section sebagai komponen server kecuali interaksi (hero canvas, tema, tilt, form, Lenis). Konten dibaca lewat `lib/queries.ts` (async) sehingga Supabase tinggal mengganti isi fungsi di P2 tanpa menyentuh komponen. 3D hanya di layer ambient hero lewat R3F; section lain memakai CSS 3D + `motion`.

**Tech Stack:** Next.js 15 (App Router), React 19, TypeScript 5, Tailwind CSS v4 (CSS-first), `motion`, `lenis`, `lucide-react`, `three` + `@react-three/fiber`, `zod`, `vitest`, `clsx` + `tailwind-merge`.

**Spec:** `D:\project\Portfolio\superpower\PRD.md` (+ mockup `superpower\portfolio.html` sebagai acuan visual)

## Global Constraints

- Bahasa konten: Indonesia, persis copy PRD §17 dan §18.4. `lang="id"`.
- Dark-only. Accent default `#C6F432`, ink `#0B0D05`. 5 swatch: lime, violet `#A78BFA`, sky `#5CCBFF`, coral `#FF7A59`, rose `#FF6FB5`.
- Font: Archivo (display) + Figtree (body) via `next/font/google`, `display: 'swap'`, subset latin. `lucide-react` untuk ikon; **tidak** pakai Material Symbols.
- Tailwind v4 CSS-first (`@theme` di `globals.css`), **tanpa** `tailwind.config.ts`. Tanpa shadcn CLI; hanya helper `cn()`.
- Tanpa Supabase, tanpa `.env`, tanpa API route di P1. Form kontak memakai `mailto:`.
- Tanpa ESLint. Verifikasi = `npx tsc --noEmit`, `npm run build`, `npx vitest run`.
- Gambar dilayani dari `public/images/`; tidak ada URL `googleusercontent` di kode akhir.
- Semua animasi hormati `prefers-reduced-motion: reduce` (nonaktif total, bukan diperlambat).
- Dependensi: tidak menambah paket di luar daftar Tech Stack. `@react-three/drei` hanya bila benar-benar dipakai.

## Review Focus

1. `prefers-reduced-motion` aktif → Lenis, R3F, tilt, dan reveal tidak jalan; layout tetap utuh.
2. Pengguna keyboard → tab melewati Nav, swatch (radiogroup panah), drawer mobile, form; fokus terlihat.
3. `localStorage` diblokir/private mode → tema tetap berganti di sesi itu, tidak ada error.
4. Lebar 360px → judul hero, email panjang, dan chip tech stack tidak meluber horizontal.
5. Perangkat tanpa WebGL → hero jatuh ke gradient CSS, tidak ada layar kosong atau console error.
6. Nama/subjek non-ASCII di form → `mailto:` meng-encode benar (`encodeURIComponent`).

---

### Task 1: Scaffold Next.js + Tailwind v4 + gambar lokal

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `app/layout.tsx`, `app/page.tsx`, `app/globals.css`, `.gitignore`, `vitest.config.ts`
- Create: `public/images/{hero-portrait.png,about-photo.jpg,proj-santri.jpg,proj-lifeup.jpg,proj-literacy.jpg,proj-voxly.jpg,proj-portfolio.jpg}`

**Interfaces:**
- Produces: proyek yang bisa `npm run build`; alias `@/*` → root.

- [ ] **Step 1:** `npm init -y`, install: `next@15 react@19 react-dom@19 typescript @types/react @types/node @types/react-dom tailwindcss@4 @tailwindcss/postcss motion lenis lucide-react three @react-three/fiber zod clsx tailwind-merge`, dev: `vitest`.
- [ ] **Step 2:** Tulis `tsconfig.json` (`strict: true`, `paths: { "@/*": ["./*"] }`), `next.config.ts` kosong-default, `postcss.config.mjs` dengan `@tailwindcss/postcss`, `vitest.config.ts` (environment `node`, include `lib/**/*.test.ts`).
- [ ] **Step 3:** `app/layout.tsx` minimal (`html lang="id"`, render children) dan `app/page.tsx` sementara berisi `<h1>Portfolio</h1>`.
- [ ] **Step 4:** Unduh 7 gambar dari URL di `superpower/portfolio.html` (baris 321, 409, 531, 551, 571, 591, 611) ke `public/images/` dengan nama di atas. Verifikasi: `Get-ChildItem public/images` menampilkan 7 file, semua > 10KB.
- [ ] **Step 5:** Run: `npx tsc --noEmit` → tidak ada error. Run: `npm run build` → sukses.
- [ ] **Step 6:** Commit `chore: scaffold next.js 15 + tailwind v4`.

### Task 2: Basis visual (token, font, utility)

**Files:**
- Modify: `app/globals.css`, `app/layout.tsx`
- Create: `lib/utils.ts`, `lib/theme.ts`

**Interfaces:**
- Produces: `cn(...classes: ClassValue[]): string`; `ACCENTS: { name: string; hex: string; glow: string; grid: string }[]` (5 item, urutan lime→rose); CSS var `--nx-accent`, `--nx-accent-ink`, `--nx-accent-glow`, `--nx-grid-glow`, `--cursor-x`, `--cursor-y`; utility `.nexa-grid-base`, `.nexa-grid-glow`, `.nexa-cursor-aura`, `.character-blend`, `.tilt-card`, `.font-archivo`, `.font-mono-code`.

- [ ] **Step 1:** Di `globals.css`: `@import "tailwindcss";` + `@theme` untuk warna (`background #0A0A0A`, `card #141414`, `border #262626`, `foreground #FAFAFA`) dan font family (`--font-display` Archivo, `--font-body` Figtree). Salin blok utility dari mockup (baris 143–217), ganti `body` background/color ke token.
- [ ] **Step 2:** Tambah `@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation-duration: .01ms !important; transition-duration: .01ms !important; scroll-behavior: auto !important } }`.
- [ ] **Step 3:** `lib/utils.ts`: implement `cn()` dengan `clsx` + `twMerge`.
- [ ] **Step 4:** `lib/theme.ts`: ekspor `ACCENTS` dengan 5 entri; `glow` = `rgba(...,0.25)`, `grid` = `rgba(...,0.16)` sesuai mockup baris 298–302.
- [ ] **Step 5:** `layout.tsx`: load `Archivo` (weights `['700','800','900']`) dan `Figtree` (`['400','500','600','700']`) lewat `next/font/google`, pasang CSS var ke `<html className>`, import `globals.css`.
- [ ] **Step 6:** Run: `npm run build` → sukses; `npx tsc --noEmit` → bersih. Commit `feat: visual tokens and fonts`.

### Task 3: Konten lokal + query layer

**Files:**
- Create: `lib/content.ts`, `lib/queries.ts`, `lib/queries.test.ts`

**Interfaces:**
- Produces:
  - tipe `Profile`, `Stat`, `Project`, `Skill`, `Experience` (field persis kolom PRD §6.1; `Project.slug|title|year|role|summary|process|outcome|techStack|thumbnailUrl|gallery|demoUrl|repoUrl|featured|sortOrder`).
  - `getProfile(): Promise<Profile | null>`, `getStats(): Promise<Stat[]>`, `getProjects(): Promise<Project[]>`, `getProjectBySlug(slug: string): Promise<Project | null>`, `getSkills(): Promise<Skill[]>`, `getExperience(): Promise<Experience[]>`.
  - `PROJECT_SLUGS: string[]` untuk `generateStaticParams`.

- [ ] **Step 1:** Tulis test gagal di `lib/queries.test.ts`:

```ts
import { describe, expect, it } from 'vitest'
import { getProfile, getProjects, getProjectBySlug, getSkills, getExperience } from './queries'

describe('content', () => {
  it('has profile with PRD identity', async () => {
    const p = await getProfile()
    expect(p?.fullName).toBe('A Hanan Ashrawi Manap')
    expect(p?.email).toBe('ashrawyhanan1117@gmail.com')
    expect(p?.phoneWa).toBe('+6287755889669')
  })
  it('has exactly 5 unique projects in sort order', async () => {
    const projects = await getProjects()
    expect(projects).toHaveLength(5)
    expect(new Set(projects.map((p) => p.slug)).size).toBe(5)
    expect(projects.map((p) => p.slug)).toEqual([
      'santri-permit', 'lifeup', 'literacy', 'voxly', 'portofolio',
    ])
  })
  it('finds project by slug and returns null otherwise', async () => {
    expect((await getProjectBySlug('voxly'))?.title).toBe('Voxly')
    expect(await getProjectBySlug('nope')).toBeNull()
  })
  it('has 3 skill categories and 1 experience', async () => {
    const skills = await getSkills()
    expect(new Set(skills.map((s) => s.category))).toEqual(new Set(['hard', 'soft', 'tools']))
    expect(await getExperience()).toHaveLength(1)
  })
})
```

- [ ] **Step 2:** Run: `npx vitest run` → FAIL (module tidak ada).
- [ ] **Step 3:** Isi `lib/content.ts` dengan data persis PRD §17.1–17.6 + §18.4 (termasuk `process`/`outcome` per proyek, `thumbnailUrl: '/images/proj-*.jpg'`, `year: 2024` kecuali portofolio `2025`, `featured: true` semua, `sortOrder` 1..5, stats `5 / 05 / 2025`).
- [ ] **Step 4:** Isi `lib/queries.ts`: fungsi async mengembalikan data dari `content.ts`; `getProjectBySlug` filter; `getProjects` sort by `sortOrder`; ekspor `PROJECT_SLUGS`.
- [ ] **Step 5:** Run: `npx vitest run` → PASS.
- [ ] **Step 6:** Commit `feat: typed local content and query layer`.

### Task 4: Provider (tema, Lenis, reveal)

**Files:**
- Create: `components/providers/ThemeProvider.tsx`, `components/providers/LenisProvider.tsx`, `components/motion/Reveal.tsx`
- Modify: `app/layout.tsx`

**Interfaces:**
- Produces: `useAccent(): { accent: string; setAccent(hex: string): void }`; `<LenisProvider>`; `<Reveal as?: keyof JSX.IntrinsicElements; delay?: number>`; key localStorage `portfolio-accent`.
- Consumes: `ACCENTS` dari `lib/theme.ts`.

- [ ] **Step 1:** `ThemeProvider` (client): state accent default `#C6F432`; `useEffect` baca `localStorage` dalam `try/catch`; `setAccent` menulis CSS var `--nx-accent`, `--nx-accent-glow`, `--nx-grid-glow` di `document.documentElement` dan menyimpan hex ke localStorage dalam `try/catch`.
- [ ] **Step 2:** `LenisProvider` (client): `import { ReactLenis } from 'lenis/react'`; pakai `useReducedMotion()` dari `motion/react`; jika true atau WebGL tidak relevan, render children tanpa Lenis. Opsi `{ lerp: 0.1 }`.
- [ ] **Step 3:** `Reveal`: `motion.div` dengan `initial={{ opacity: 0, y: 24 }}`, `whileInView={{ opacity: 1, y: 0 }}`, `viewport={{ once: true, amount: 0.3 }}`, `transition={{ duration: 0.5, delay }}`; jika `useReducedMotion()` → render children tanpa animasi.
- [ ] **Step 4:** Bungkus `layout.tsx` dengan `ThemeProvider` lalu `LenisProvider` (di dalam `<body>`, sebelum children).
- [ ] **Step 5:** Run: `npm run build` → sukses. Manual: ganti accent lewat console `document.documentElement.style.setProperty('--nx-accent','#FF0000')` → halaman ikut berubah.
- [ ] **Step 6:** Commit `feat: theme, lenis, reveal providers`.

### Task 5: Shell — Nav + Footer

**Files:**
- Create: `components/sections/Nav.tsx`, `components/sections/Footer.tsx`
- Modify: `app/page.tsx`

**Interfaces:**
- Produces: `<Nav />` (sticky, blur, brand `AA`/`ASHRAWI`, 6 link, status pill, drawer mobile), `<Footer />`.
- Consumes: `getProfile()` untuk nama/email di footer.

- [ ] **Step 1:** Port markup Nav dari mockup baris 223–264; ganti ikon ke lucide (`ArrowUpRight`, `Menu`, `X`), hilangkan inline style accent → pakai `var(--nx-accent)`.
- [ ] **Step 2:** Tambah `aria-current` pada link aktif (state via `useState` + hero `IntersectionObserver` sederhana atau statis `#home`), `aria-expanded` drawer, tutup drawer saat link diklik, dan `Escape`.
- [ ] **Step 3:** Skip link: `<a href="#main" className="sr-only focus:not-sr-only ...">Lompat ke konten</a>` di awal body.
- [ ] **Step 4:** Footer dari mockup baris 737–747 dengan tahun dari data profil.
- [ ] **Step 5:** Run: `npm run build`; manual: tab dari atas → skip link → brand → nav → status → hamburger; fokus terlihat.
- [ ] **Step 6:** Commit `feat: navigation and footer shell`.

### Task 6: Hero Nexa + ambient 3D

**Files:**
- Create: `components/sections/HeroNexa.tsx`, `components/three/HeroAmbient.tsx`
- Modify: `app/page.tsx`

**Interfaces:**
- Produces: `<HeroNexa profile={Profile} stats={Stat[]} />` (client component).
- Consumes: `useAccent`, `ACCENTS`, `profile.photoUrl`.

- [ ] **Step 1:** Port markup hero mockup baris 267–401: tool rail, grid layer, aura, grid glow, karakter (`next/image` dari `profile.photoUrl`, `character-blend`, `priority`), info bar, discipline pill, h1 2 baris, bio, CTA, 3 stat card.
- [ ] **Step 2:** `pointermove` di section → set `--cursor-x`/`--cursor-y` (port mockup baris 766–777). Jangan pasang listener saat `useReducedMotion()`.
- [ ] **Step 3:** Swatch: `role="radiogroup"`, panah atas/bawah pindah pilihan, klik → `setAccent`; ring aktif mengikuti accent state.
- [ ] **Step 4:** Rotasi discipline tiap 2400ms dengan `setInterval` dibersihkan di cleanup; berhenti jika reduced-motion.
- [ ] **Step 5:** Tool rail: tombol `aria-pressed` + label aktif di info bar; hanya Select yang bermakna, sisanya ornamen. Tambah komentar: `// shortcut: tool rail is decorative except Select, wire real tools only if canvas editing ships`.
- [ ] **Step 6:** Headline: `<h1 contentEditable suppressContentEditableWarning>`; tombol reset mengembalikan teks asli `A HANAN` / `ASHRAWI` dan accent default.
- [ ] **Step 7:** `HeroAmbient.tsx`: `'use client'`, `dynamic(..., { ssr: false })`; `<Canvas dpr={[1, 1.5]} frameloop="demand" gl={{ antialias: false }}>`, isi `<points>` ~800 titik wireframe, rotasi halus dari pointer + scroll offset, `invalidate()` pada `pointermove`/`scroll`. `onCreated` cek WebGL; jika gagal render `null`.
- [ ] **Step 8:** Guard: tidak mount saat reduced-motion; layer `absolute inset-0 -z-10 pointer-events-none`, opacity ≤ 0.5 agar teks tetap terbaca.
- [ ] **Step 9:** Run: `npm run build`, `npx tsc --noEmit`. Manual: tab ke semua CTA/swatch; 360px tidak overflow horizontal (`document.documentElement.scrollWidth === innerWidth`).
- [ ] **Step 10:** Commit `feat: nexa hero with ambient 3d layer`.

### Task 7: About + Skills

**Files:**
- Create: `components/sections/About.tsx`, `components/sections/Skills.tsx`
- Modify: `app/page.tsx`

**Interfaces:**
- Produces: `<About profile={Profile} />`, `<Skills skills={Skill[]} />` (keduanya bisa client karena `Reveal`).
- Consumes: `getProfile()`, `getSkills()`, `getExperience()` (tanggal/period tidak dipakai di sini).

- [ ] **Step 1:** Port About mockup baris 404–460: foto `next/image` (rasio 4/5), eyebrow, badge English Proficiency, nama, role, bio, 3 kartu nilai (Integritas/Ketelitian/Adaptasi, ikon lucide `BadgeCheck`, `Focus`, `Zap`), link GitHub/LinkedIn dengan `href` dari `profile.socials` jika ada, fallback `#contact`.
- [ ] **Step 2:** Port Skills baris 463–512: 3 kartu (hard/tools/soft) dari `getSkills()` dikelompokkan per `category`; label grup `Hard Skills`, `Tools`, `Soft Skills`; soft skill sebagai pill.
- [ ] **Step 3:** Bungkus tiap blok dengan `Reveal` (stagger `delay` 0.08 antar kartu).
- [ ] **Step 4:** Heading hierarchy: `h2` section, `h3` kartu. Run: `npm run build`.
- [ ] **Step 5:** Commit `feat: about and skills sections`.

### Task 8: Projects + detail proyek

**Files:**
- Create: `components/sections/Projects.tsx`, `components/sections/ProjectCard.tsx`, `app/projects/[slug]/page.tsx`
- Modify: `app/page.tsx`

**Interfaces:**
- Produces: `<Projects projects={Project[]} />`; route `/projects/[slug]` dengan `generateStaticParams` dari `PROJECT_SLUGS` dan `notFound()` jika `getProjectBySlug` null.
- Consumes: `getProjects`, `getProjectBySlug`, `PROJECT_SLUGS`.

- [ ] **Step 1:** Port grid Projects baris 515–633: header, lalu 5 kartu; kartu 1–4 `aspect-video`, kartu 5 (`portofolio`) `md:col-span-2` dengan layout horizontal. Thumbnail `next/image`, chip `techStack`, nomor `01..05`.
- [ ] **Step 2:** `ProjectCard`: tilt pointer — `onPointerMove` hitung `rx/ry` (maks ±6deg) → set CSS var, `onPointerLeave` reset; `.tilt-card` sudah ada `preserve-3d`. Skip saat reduced-motion atau `pointer: coarse`.
- [ ] **Step 3:** Parallax scroll di grid: `useScroll({ target: ref, offset: ['start end', 'end start'] })` + `useTransform` → `translateY` maks 40px pada tiap kolom (ganjil/genap beda arah).
- [ ] **Step 4:** Seluruh kartu dibungkus `<Link href={`/projects/${slug}`}>` dengan `aria-label` judul; hover lift + border accent.
- [ ] **Step 5:** Detail page (server): thumbnail besar, judul, tahun, role, chip tech, `summary`, `process`, `outcome`, tombol demo/repo (jika ada), link "Kembali ke proyek". `generateMetadata` per slug (title + description dari `summary`).
- [ ] **Step 6:** Run: `npm run build` → 5 halaman detail ter-prerender (`● /projects/[slug]`). Manual: buka `/projects/voxly` dan `/projects/does-not-exist` → 404.
- [ ] **Step 7:** Commit `feat: projects grid and detail pages`.

### Task 9: Experience timeline

**Files:**
- Create: `components/sections/Experience.tsx`
- Modify: `app/page.tsx`

**Interfaces:**
- Produces: `<Experience items={Experience[]} />`.
- Consumes: `getExperience()`.

- [ ] **Step 1:** Port markup baris 636–659: eyebrow, `h2`, timeline kiri (`pl-8 border-l-2`), item dengan dot accent.
- [ ] **Step 2:** Ganti border statis dengan elemen garis absolute: `useScroll({ target, offset: ['start 80%', 'end 60%'] })` → `scaleY` 0→1, `origin-top`, warna accent. Saat reduced-motion → `scaleY: 1`.
- [ ] **Step 3:** Item ke-`n` slide dari kiri dengan `Reveal` (delay 0.1).
- [ ] **Step 4:** Sertakan `description` dan badge `period`; sertifikat hanya dirender jika `certificateUrl` ada.
- [ ] **Step 5:** Run: `npm run build`; manual scroll → garis tumbuh, tidak ada layout shift.
- [ ] **Step 6:** Commit `feat: scroll-driven experience timeline`.

### Task 10: Contact + form mailto

**Files:**
- Create: `components/sections/Contact.tsx`, `lib/contact.ts`, `lib/contact.test.ts`
- Modify: `app/page.tsx`

**Interfaces:**
- Produces: `buildMailto(input: { name: string; email: string; subject?: string; message: string }, to: string): string`; schema `contactSchema` (zod: name 2–100, email email, subject ≤150 optional, message 10–2000, honeypot max 0).
- Consumes: `getProfile()`.

- [ ] **Step 1:** Tulis test gagal:

```ts
import { describe, expect, it } from 'vitest'
import { buildMailto, contactSchema } from './contact'

describe('buildMailto', () => {
  it('encodes subject and body, includes sender info', () => {
    const url = buildMailto(
      { name: 'Hanan', email: 'a@b.com', subject: 'Magang & Kolaborasi', message: 'Halo, saya tertarik.' },
      'to@x.com'
    )
    expect(url.startsWith('mailto:to@x.com?')).toBe(true)
    expect(url).toContain('subject=Magang%20%26%20Kolaborasi')
    expect(decodeURIComponent(url)).toContain('Halo, saya tertarik.')
    expect(decodeURIComponent(url)).toContain('a@b.com')
  })
})

describe('contactSchema', () => {
  it('rejects short message and filled honeypot', () => {
    expect(contactSchema.safeParse({ name: 'A', email: 'b@c.com', message: 'pendek', honeypot: '' }).success).toBe(false)
    expect(contactSchema.safeParse({ name: 'Hanan', email: 'a@b.com', message: 'Pesan yang cukup panjang', honeypot: 'bot' }).success).toBe(false)
  })
})
```

- [ ] **Step 2:** Run: `npx vitest run lib/contact.test.ts` → FAIL.
- [ ] **Step 3:** Implement `lib/contact.ts`: `buildMailto` pakai `encodeURIComponent` untuk subject dan body; body = `Dari: {name} <{email}>\n\n{message}`.
- [ ] **Step 4:** Run: `npx vitest run` → PASS.
- [ ] **Step 5:** Port form Contact baris 662–733. Tambah field honeypot `className="hidden"` + `tabIndex={-1}` + `autoComplete="off"`.
- [ ] **Step 6:** Submit handler: validasi `contactSchema`, error per-field di bawah input dengan `aria-describedby` + `aria-invalid`; sukses → `window.location.href = buildMailto(...)` dan tampilkan catatan: "Email client dibuka. Jika tidak terbuka, kirim langsung ke ashrawyhanan1117@gmail.com." Jangan menampilkan "Pesan terkirim" karena belum ada backend.
- [ ] **Step 7:** Tombol submit `disabled` saat proses; link WA `https://wa.me/6287755889669` + `rel="noopener noreferrer"`; mailto card.
- [ ] **Step 8:** Run: `npm run build`, `npx vitest run`. Manual: submit dengan pesan 5 karakter → error; pesan valid → email client terbuka.
- [ ] **Step 9:** Commit `feat: contact form with mailto handoff`.

### Task 11: SEO, metadata, 404

**Files:**
- Create: `app/sitemap.ts`, `app/robots.ts`, `app/not-found.tsx`, `app/error.tsx`
- Modify: `app/layout.tsx`, `app/page.tsx`, `app/projects/[slug]/page.tsx`

**Interfaces:**
- Produces: metadata default (title template `%s — A Hanan Ashrawi Manap`, description dari `profile.bio`), JSON-LD `Person`, sitemap dari `PROJECT_SLUGS`, robots allow all.

- [ ] **Step 1:** `layout.tsx`: `export const metadata` (title, description, `metadataBase` dari `process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'`, openGraph basic, `lang` sudah `id`).
- [ ] **Step 2:** `app/page.tsx`: JSON-LD `Person` (`name`, `jobTitle`, `email`, `sameAs` dari socials) via `<script type="application/ld+json">`.
- [ ] **Step 3:** `sitemap.ts` menghasilkan `/` + 5 `/projects/*`; `robots.ts` allow `/` dan set sitemap.
- [ ] **Step 4:** `not-found.tsx` dan `error.tsx` (client, tombol "Coba lagi" + link Home) bergaya token yang sama.
- [ ] **Step 5:** Run: `npm run build`; manual: `/sitemap.xml`, `/robots.txt`, `/halaman-ngawur` → 404.
- [ ] **Step 6:** Commit `feat: seo, sitemap and error pages`.

### Task 12: QA pass

**Files:**
- Modify: file apa pun yang gagal QA.

**Interfaces:** tidak ada API baru.

- [ ] **Step 1:** `npx tsc --noEmit` → bersih.
- [ ] **Step 2:** `npx vitest run` → semua lulus.
- [ ] **Step 3:** `npm run build` → sukses, tidak ada warning hydration.
- [ ] **Step 4:** `npm run start`, cek: 360px, 768px, 1440px; `document.documentElement.scrollWidth === window.innerWidth` di tiap lebar.
- [ ] **Step 5:** DevTools → Rendering → `prefers-reduced-motion: reduce`: tidak ada animasi/Lenis/tilt/3D; layout utuh.
- [ ] **Step 6:** Tab penuh: skip link → nav → hamburger → nav mobile → CTA → swatch → tool → form → footer. Setiap elemen punya fokus terlihat.
- [ ] **Step 7:** Disable WebGL (`chrome://flags` atau blokir) → hero tetap terbaca.
- [ ] **Step 8:** Console bersih di production build.
- [ ] **Step 9:** Commit `chore: qa fixes for p1`.

---

## Out of Scope (P2/P3)

Supabase + `queries.ts` swap, `POST /api/contact` + rate limit + Resend, OG image dinamis, JSON-LD per proyek, dashboard admin, bilingual, blog, PWA.
